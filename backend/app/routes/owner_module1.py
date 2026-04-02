from __future__ import annotations

import hashlib
import json
from datetime import datetime, timedelta

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.dependencies.auth import require_active_session
from app.models.owner import AuditMasterLog, EmergencyOverrideMaster, OwnerAuth, PaymentLockMaster
from app.models.project import Approval, Alert, Project
from app.schemas.owner_schema import (
    AuditLogOut,
    EmergencyOverrideCreateRequest,
    EmergencyOverrideOut,
    PaymentLockReleaseRequest,
    PaymentLockStatusOut,
)


router = APIRouter()


def _next_int(db: Session, model, field_name: str) -> int:
    field = getattr(model, field_name)
    last = db.query(model).order_by(field.desc()).first()
    return (getattr(last, field_name) if last else 0) + 1


def _audit(
    db: Session,
    *,
    owner: OwnerAuth,
    module_name: str,
    action_type: str,
    entity_type: str,
    entity_id: str | None,
    before_state: dict | None = None,
    after_state: dict | None = None,
    risk_level: str = "Low",
):
    audit_id = _next_int(db, AuditMasterLog, "Audit_ID")
    before_json = json.dumps(before_state, ensure_ascii=False) if before_state is not None else None
    after_json = json.dumps(after_state, ensure_ascii=False) if after_state is not None else None
    data_hash = hashlib.sha256(((before_json or "") + "|" + (after_json or "")).encode("utf-8")).hexdigest()
    entry = AuditMasterLog(
        Audit_ID=audit_id,
        Module_Name=module_name,
        Action_Type=action_type,
        Entity_Type=entity_type,
        Entity_ID=entity_id,
        Performed_By="OWNER",
        Owner_ID=owner.Owner_ID,
        Action_Time=datetime.utcnow(),
        Risk_Level=risk_level,
        Immutable_Flag=True,
        Before_State=before_json,
        After_State=after_json,
        Data_Hash=data_hash,
    )
    db.add(entry)


def _ensure_demo_approvals(db: Session):
    if db.query(Approval).count() > 0:
        return
    demo = [
        Approval(
            Approval_ID=12,
            Approval_Type="Payment",
            Project_Name="Skyline Heights",
            Requested_By="Project Manager / Exec",
            Requested_Amount=1200000,
            Currency="INR",
            Risk_Flag="Low",
            Status="Pending",
        ),
        Approval(
            Approval_ID=13,
            Approval_Type="Vendor",
            Project_Name="Grand Mall Mumbai",
            Requested_By="Lead Site Engineer",
            Requested_Amount=0,
            Currency="INR",
            Risk_Flag="High",
            Status="Pending",
        ),
        Approval(
            Approval_ID=14,
            Approval_Type="Budget Revisions",
            Project_Name="Nova Industrial",
            Requested_By="Director / Procurement",
            Requested_Amount=450000,
            Currency="USD",
            Risk_Flag="Normal",
            Status="Pending",
        ),
    ]
    for a in demo:
        db.add(a)
    db.commit()


@router.get("/approvals/pending")
def list_pending_approvals(db: Session = Depends(get_db), owner: OwnerAuth = Depends(require_active_session)):
    _ensure_demo_approvals(db)
    pending = db.query(Approval).filter(Approval.Status == "Pending").order_by(Approval.Timestamp.desc()).all()
    return [
        {
            "approval_id": a.Approval_ID or a.id,
            "approval_type": a.Approval_Type,
            "project_name": a.Project_Name,
            "requested_by": a.Requested_By,
            "requested_amount": a.Requested_Amount,
            "currency": a.Currency,
            "risk_flag": a.Risk_Flag,
            "status": a.Status,
            "timestamp": a.Timestamp,
        }
        for a in pending
    ]


@router.get("/approvals/history")
def list_approval_history(db: Session = Depends(get_db), owner: OwnerAuth = Depends(require_active_session)):
    history = db.query(Approval).filter(Approval.Status != "Pending").order_by(Approval.Timestamp.desc()).limit(50).all()
    return [
        {
            "approval_id": a.Approval_ID or a.id,
            "approval_type": a.Approval_Type,
            "project_name": a.Project_Name,
            "status": a.Status,
            "timestamp": a.Timestamp,
            "approved_by": owner.Owner_Name,
        }
        for a in history
    ]


@router.post("/approvals/{approval_id}/approve")
def approve(approval_id: int, body: PaymentLockReleaseRequest, db: Session = Depends(get_db), owner: OwnerAuth = Depends(require_active_session)):
    approval = db.query(Approval).filter((Approval.Approval_ID == approval_id) | (Approval.id == approval_id)).first()
    if not approval:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Approval not found")
    if approval.Status != "Pending":
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Already decided")

    before = {"status": approval.Status}
    approval.Status = "Approved"
    approval.Timestamp = datetime.utcnow()
    db.add(approval)

    _audit(
        db,
        owner=owner,
        module_name="APPROVAL",
        action_type="APPROVE",
        entity_type="APPROVAL",
        entity_id=str(approval_id),
        before_state=before,
        after_state={"status": approval.Status, "signature": body.signature},
        risk_level="Low" if (approval.Risk_Flag or "Normal") != "High" else "High",
    )
    db.commit()
    return {"status": "success"}


@router.post("/approvals/{approval_id}/reject")
def reject(
    approval_id: int,
    body: dict,
    db: Session = Depends(get_db),
    owner: OwnerAuth = Depends(require_active_session),
):
    signature = str(body.get("signature") or "").strip()
    remarks = str(body.get("remarks") or "").strip()
    if not signature or len(signature) < 3:
        raise HTTPException(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, detail="Digital signature required")
    if not remarks:
        raise HTTPException(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, detail="Remarks required")

    approval = db.query(Approval).filter((Approval.Approval_ID == approval_id) | (Approval.id == approval_id)).first()
    if not approval:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Approval not found")
    if approval.Status != "Pending":
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Already decided")

    before = {"status": approval.Status}
    approval.Status = "Rejected"
    approval.Timestamp = datetime.utcnow()
    db.add(approval)

    _audit(
        db,
        owner=owner,
        module_name="APPROVAL",
        action_type="REJECT",
        entity_type="APPROVAL",
        entity_id=str(approval_id),
        before_state=before,
        after_state={"status": approval.Status, "signature": signature, "remarks": remarks},
        risk_level="High",
    )
    db.commit()
    return {"status": "success"}


def _get_active_lock(db: Session, owner_id: str) -> PaymentLockMaster | None:
    return (
        db.query(PaymentLockMaster)
        .filter(PaymentLockMaster.Owner_ID == owner_id)
        .filter(PaymentLockMaster.Lock_Status == "Active")
        .order_by(PaymentLockMaster.Lock_Start_Time.desc())
        .first()
    )


@router.get("/payment-lock/status", response_model=PaymentLockStatusOut)
def payment_lock_status(db: Session = Depends(get_db), owner: OwnerAuth = Depends(require_active_session)):
    lock = _get_active_lock(db, owner.Owner_ID)
    if not lock:
        return PaymentLockStatusOut(is_locked=False, lock_level="Global", lock_reason=None, lock_start_time=None)
    return PaymentLockStatusOut(
        is_locked=True,
        lock_level=lock.Lock_Level or "Global",
        lock_reason=lock.Lock_Reason,
        lock_start_time=lock.Lock_Start_Time,
    )


@router.post("/payment-lock/release")
def payment_lock_release(body: PaymentLockReleaseRequest, db: Session = Depends(get_db), owner: OwnerAuth = Depends(require_active_session)):
    signature = body.signature.strip()
    if len(signature) < 3:
        raise HTTPException(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, detail="Digital signature required")

    lock = _get_active_lock(db, owner.Owner_ID)
    if not lock:
        return {"status": "success", "message": "Already released"}

    before = {"status": lock.Lock_Status}
    lock.Lock_Status = "Released"
    lock.Lock_End_Time = datetime.utcnow()
    db.add(lock)

    _audit(
        db,
        owner=owner,
        module_name="PAYMENT_LOCK",
        action_type="UNLOCK",
        entity_type="LOCK",
        entity_id=str(lock.Lock_ID),
        before_state=before,
        after_state={"status": lock.Lock_Status, "signature": signature},
        risk_level="High",
    )

    db.commit()
    return {"status": "success"}


@router.post("/payment-lock/activate")
def payment_lock_activate(body: dict, db: Session = Depends(get_db), owner: OwnerAuth = Depends(require_active_session)):
    reason = str(body.get("reason") or "").strip() or "Owner activated lock"
    if _get_active_lock(db, owner.Owner_ID):
        return {"status": "success", "message": "Already active"}

    lock_id = _next_int(db, PaymentLockMaster, "Lock_ID")
    lock = PaymentLockMaster(Lock_ID=lock_id, Owner_ID=owner.Owner_ID, Lock_Level="Global", Lock_Status="Active", Lock_Reason=reason)
    db.add(lock)
    _audit(
        db,
        owner=owner,
        module_name="PAYMENT_LOCK",
        action_type="LOCK",
        entity_type="LOCK",
        entity_id=str(lock_id),
        before_state=None,
        after_state={"status": "Active", "reason": reason},
        risk_level="High",
    )
    db.commit()
    return {"status": "success"}


@router.get("/emergency-overrides/active")
def list_active_overrides(db: Session = Depends(get_db), owner: OwnerAuth = Depends(require_active_session)):
    active = (
        db.query(EmergencyOverrideMaster)
        .filter(EmergencyOverrideMaster.Owner_ID == owner.Owner_ID)
        .filter(EmergencyOverrideMaster.Override_Status == "Active")
        .order_by(EmergencyOverrideMaster.Start_Time.desc())
        .all()
    )
    return [
        {
            "override_id": o.Override_ID,
            "override_type": o.Override_Type,
            "override_scope": o.Override_Level,
            "override_status": o.Override_Status,
            "override_reason": o.Override_Reason,
            "estimated_risk_value": o.Risk_Value,
            "start_time": o.Start_Time,
            "end_time": o.End_Time,
        }
        for o in active
    ]


@router.post("/emergency-overrides", response_model=EmergencyOverrideOut)
def create_override(req: EmergencyOverrideCreateRequest, db: Session = Depends(get_db), owner: OwnerAuth = Depends(require_active_session)):
    override_id = _next_int(db, EmergencyOverrideMaster, "Override_ID")
    start = datetime.utcnow()
    end = start + timedelta(minutes=int(req.override_duration_minutes))
    row = EmergencyOverrideMaster(
        Override_ID=override_id,
        Owner_ID=owner.Owner_ID,
        Override_Type=req.override_type,
        Override_Level=req.override_scope,
        Override_Status="Active",
        Override_Reason=req.override_reason,
        Risk_Value=req.estimated_risk_value,
        Start_Time=start,
        End_Time=end,
    )
    db.add(row)
    _audit(
        db,
        owner=owner,
        module_name="EMERGENCY_OVERRIDE",
        action_type="ACTIVATE",
        entity_type="OVERRIDE",
        entity_id=str(override_id),
        before_state=None,
        after_state={"override_type": req.override_type, "override_scope": req.override_scope, "end_time": end.isoformat()},
        risk_level="High",
    )
    db.commit()
    return EmergencyOverrideOut(
        override_id=override_id,
        override_type=req.override_type,
        override_scope=req.override_scope,
        override_status="Active",
        override_reason=req.override_reason,
        estimated_risk_value=req.estimated_risk_value,
        start_time=start,
        end_time=end,
    )


@router.post("/emergency-overrides/{override_id}/terminate")
def terminate_override(override_id: int, db: Session = Depends(get_db), owner: OwnerAuth = Depends(require_active_session)):
    row = (
        db.query(EmergencyOverrideMaster)
        .filter(EmergencyOverrideMaster.Owner_ID == owner.Owner_ID)
        .filter(EmergencyOverrideMaster.Override_ID == override_id)
        .first()
    )
    if not row:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Override not found")
    if row.Override_Status != "Active":
        return {"status": "success", "message": "Already terminated"}

    before = {"status": row.Override_Status}
    row.Override_Status = "Terminated"
    row.End_Time = datetime.utcnow()
    db.add(row)
    _audit(
        db,
        owner=owner,
        module_name="EMERGENCY_OVERRIDE",
        action_type="TERMINATE",
        entity_type="OVERRIDE",
        entity_id=str(override_id),
        before_state=before,
        after_state={"status": row.Override_Status},
        risk_level="High",
    )
    db.commit()
    return {"status": "success"}


@router.get("/audit", response_model=list[AuditLogOut])
def list_audit(db: Session = Depends(get_db), owner: OwnerAuth = Depends(require_active_session)):
    logs = (
        db.query(AuditMasterLog)
        .filter(AuditMasterLog.Owner_ID == owner.Owner_ID)
        .order_by(AuditMasterLog.Action_Time.desc())
        .limit(200)
        .all()
    )
    return [
        AuditLogOut(
            audit_id=l.Audit_ID,
            module_name=l.Module_Name,
            action_type=l.Action_Type,
            entity_type=l.Entity_Type,
            entity_id=l.Entity_ID,
            performed_by=l.Performed_By,
            action_time=l.Action_Time,
            risk_level=l.Risk_Level or "Low",
        )
        for l in logs
    ]

