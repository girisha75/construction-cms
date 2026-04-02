from __future__ import annotations

import hashlib
import json
import os
import random
from datetime import datetime, timedelta

from fastapi import APIRouter, Depends, HTTPException, Request, status
from sqlalchemy.orm import Session

from app.core.security import create_access_token, hash_password, verify_password
from app.database import get_db
from app.models.owner import AuditMasterLog, MfaChallenge, OwnerAuth, OwnerSession, TrustedDevice
from app.schemas.owner_schema import (
    OwnerLoginRequest,
    OwnerLoginResponse,
    OwnerMfaInitiateRequest,
    OwnerMfaInitiateResponse,
    OwnerMfaVerifyRequest,
    TokenResponse,
)


router = APIRouter()


def _json_hash(data: str) -> str:
    return hashlib.sha256(data.encode("utf-8")).hexdigest()


def _next_audit_id(db: Session) -> int:
    last = db.query(AuditMasterLog).order_by(AuditMasterLog.Audit_ID.desc()).first()
    return (last.Audit_ID if last else 0) + 1


def _audit(db: Session, *, module_name: str, action_type: str, entity_type: str, entity_id: str | None, owner_id: str | None):
    audit_id = _next_audit_id(db)
    entry = AuditMasterLog(
        Audit_ID=audit_id,
        Module_Name=module_name,
        Action_Type=action_type,
        Entity_Type=entity_type,
        Entity_ID=entity_id,
        Performed_By="OWNER",
        Owner_ID=owner_id,
        Risk_Level="Low",
        Immutable_Flag=True,
    )
    db.add(entry)
    db.commit()


def _ensure_single_owner(db: Session) -> OwnerAuth:
    owner = db.query(OwnerAuth).first()
    if owner:
        return owner

    default_username = os.getenv("CMS_OWNER_USERNAME", "owner")
    default_password = os.getenv("CMS_OWNER_PASSWORD", "owner123")
    created = OwnerAuth(
        Owner_Name=os.getenv("CMS_OWNER_NAME", "BuildNova Owner"),
        Login_Username=default_username,
        Password_Hash=hash_password(default_password),
        Owner_Status="Active",
        MFA_Enabled=True,
        MFA_Primary_Method="OTP",
    )
    db.add(created)
    db.commit()
    db.refresh(created)
    return created


@router.post("/owner/login", response_model=OwnerLoginResponse)
def owner_login(payload: OwnerLoginRequest, request: Request, db: Session = Depends(get_db)):
    owner = _ensure_single_owner(db)

    if owner.Owner_Status != "Active":
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Owner account suspended")
    if owner.Account_Lock_Status:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Owner account locked")

    if payload.login_username != owner.Login_Username or not verify_password(payload.password, owner.Password_Hash):
        owner.Failed_Login_Attempts = int(owner.Failed_Login_Attempts or 0) + 1
        if owner.Failed_Login_Attempts >= 3:
            owner.Account_Lock_Status = True
        db.add(owner)
        db.commit()
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")

    owner.Failed_Login_Attempts = 0
    owner.Last_Login_Time = datetime.utcnow()
    db.add(owner)
    db.commit()

    if not owner.MFA_Enabled:
        token = create_access_token("OWNER", expires_minutes=120)
        _audit(db, module_name="AUTH", action_type="LOGIN", entity_type="OWNER", entity_id=owner.Owner_ID, owner_id=owner.Owner_ID)
        return OwnerLoginResponse(mfa_required=False, challenge_id=None, mfa_method=None, otp_expires_seconds=None)

    challenge = MfaChallenge(
        Owner_ID=owner.Owner_ID,
        MFA_Method=owner.MFA_Primary_Method or "OTP",
        Device_ID=payload.device_id,
        IP_Address=request.client.host if request.client else None,
        Geo_Location=" ".join([x for x in [payload.country, payload.city] if x]) or None,
    )
    db.add(challenge)
    db.commit()
    db.refresh(challenge)

    _audit(db, module_name="AUTH", action_type="LOGIN", entity_type="OWNER", entity_id=owner.Owner_ID, owner_id=owner.Owner_ID)

    return OwnerLoginResponse(
        mfa_required=True,
        challenge_id=challenge.Challenge_ID,
        mfa_method=challenge.MFA_Method,
        otp_expires_seconds=owner.OTP_Expiry_Time,
    )


@router.post("/owner/mfa/initiate", response_model=OwnerMfaInitiateResponse)
def owner_mfa_initiate(payload: OwnerMfaInitiateRequest, db: Session = Depends(get_db)):
    owner = _ensure_single_owner(db)
    challenge = db.query(MfaChallenge).filter(MfaChallenge.Challenge_ID == payload.challenge_id).first()
    if not challenge or challenge.Owner_ID != owner.Owner_ID:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Challenge not found")

    otp = "".join(str(random.randint(0, 9)) for _ in range(6))
    challenge.OTP_Hash = hash_password(otp)
    challenge.OTP_Expires_At = datetime.utcnow() + timedelta(seconds=int(owner.OTP_Expiry_Time or 300))
    challenge.Attempts = 0
    challenge.Verified = False
    db.add(challenge)
    db.commit()

    dev_return = os.getenv("CMS_DEV_RETURN_OTP", "true").lower() in ("1", "true", "yes")
    return OwnerMfaInitiateResponse(
        status="OTP_SENT",
        mfa_method=challenge.MFA_Method,
        otp_expires_seconds=int(owner.OTP_Expiry_Time or 300),
        dev_otp=otp if dev_return else None,
    )


@router.post("/owner/mfa/verify", response_model=TokenResponse)
def owner_mfa_verify(payload: OwnerMfaVerifyRequest, request: Request, db: Session = Depends(get_db)):
    owner = _ensure_single_owner(db)
    challenge = db.query(MfaChallenge).filter(MfaChallenge.Challenge_ID == payload.challenge_id).first()
    if not challenge or challenge.Owner_ID != owner.Owner_ID:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Challenge not found")

    if challenge.Verified:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Challenge already verified")

    if not challenge.OTP_Hash or not challenge.OTP_Expires_At or datetime.utcnow() > challenge.OTP_Expires_At:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="OTP expired")

    challenge.Attempts = int(challenge.Attempts or 0) + 1
    if challenge.Attempts > int(owner.MFA_Retry_Limit or 2):
        db.add(challenge)
        db.commit()
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="MFA retry limit exceeded")

    if not verify_password(payload.otp, challenge.OTP_Hash):
        db.add(challenge)
        db.commit()
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid OTP")

    challenge.Verified = True
    db.add(challenge)

    if payload.device_id:
        device = db.query(TrustedDevice).filter(TrustedDevice.Device_ID == payload.device_id).first()
        if not device:
            device = TrustedDevice(
                Owner_ID=owner.Owner_ID,
                Device_ID=payload.device_id,
                Device_Trusted=bool(payload.trust_device),
                Country=payload.country,
                City=payload.city,
                Geo_Risk_Level="Low",
                New_Location_Flag=False,
            )
        else:
            if payload.country:
                device.Country = payload.country
            if payload.city:
                device.City = payload.city
            if payload.trust_device:
                device.Device_Trusted = True
            device.Last_Active = datetime.utcnow()
        db.add(device)

    session = OwnerSession(
        Owner_ID=owner.Owner_ID,
        Device_ID=payload.device_id,
        Last_Activity=datetime.utcnow(),
        Session_Status="Active",
        Expiry_Time=datetime.utcnow() + timedelta(minutes=120),
    )
    db.add(session)
    db.commit()
    db.refresh(session)

    _audit(db, module_name="AUTH", action_type="MFA_VERIFY", entity_type="SESSION", entity_id=session.Session_ID, owner_id=owner.Owner_ID)

    token = create_access_token("OWNER", expires_minutes=120)
    return TokenResponse(access_token=token)
