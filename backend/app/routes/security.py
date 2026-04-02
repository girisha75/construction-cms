from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.dependencies.auth import require_active_session
from app.models.owner import OwnerSession, TrustedDevice

router = APIRouter()

@router.get("/devices")
def get_devices(db: Session = Depends(get_db), owner=Depends(require_active_session)):
    devices = db.query(TrustedDevice).filter(TrustedDevice.Owner_ID == owner.Owner_ID).all()
    return [
        {
            "device_id": d.Device_ID,
            "device_trusted": bool(d.Device_Trusted),
            "country": d.Country,
            "city": d.City,
            "geo_risk_level": d.Geo_Risk_Level or "Low",
            "new_location_flag": bool(d.New_Location_Flag),
            "last_active": (d.Last_Active.isoformat() if d.Last_Active else None),
        }
        for d in devices
    ]

@router.post("/devices/{id}/revoke")
def revoke_device(id: str, db: Session = Depends(get_db), owner=Depends(require_active_session)):
    device = (
        db.query(TrustedDevice)
        .filter(TrustedDevice.Owner_ID == owner.Owner_ID)
        .filter(TrustedDevice.Device_ID == id)
        .first()
    )
    if not device:
        raise HTTPException(status_code=404, detail="Device not found")

    device.Device_Trusted = False
    db.add(device)

    sessions = (
        db.query(OwnerSession)
        .filter(OwnerSession.Owner_ID == owner.Owner_ID)
        .filter(OwnerSession.Device_ID == id)
        .filter(OwnerSession.Session_Status == "Active")
        .all()
    )
    for s in sessions:
        s.Session_Status = "Revoked"
        db.add(s)

    db.commit()
    return {"status": "success", "message": f"Device {id} access revoked."}
