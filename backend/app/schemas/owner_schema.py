from __future__ import annotations

from datetime import datetime
from typing import Optional

from pydantic import BaseModel


class OwnerLoginRequest(BaseModel):
    login_username: str
    password: str
    device_id: Optional[str] = None
    country: Optional[str] = None
    city: Optional[str] = None
    remember_device: Optional[bool] = False


class OwnerLoginResponse(BaseModel):
    mfa_required: bool
    challenge_id: Optional[str] = None
    mfa_method: Optional[str] = None
    otp_expires_seconds: Optional[int] = None


class OwnerMfaInitiateRequest(BaseModel):
    challenge_id: str


class OwnerMfaInitiateResponse(BaseModel):
    status: str
    mfa_method: str
    otp_expires_seconds: int
    dev_otp: Optional[str] = None


class OwnerMfaVerifyRequest(BaseModel):
    challenge_id: str
    otp: str
    device_id: Optional[str] = None
    trust_device: Optional[bool] = False
    country: Optional[str] = None
    city: Optional[str] = None


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"


class DeviceOut(BaseModel):
    device_id: str
    device_trusted: bool
    country: Optional[str] = None
    city: Optional[str] = None
    geo_risk_level: str
    new_location_flag: bool
    last_active: datetime


class PaymentLockStatusOut(BaseModel):
    is_locked: bool
    lock_level: str
    lock_reason: Optional[str] = None
    lock_start_time: Optional[datetime] = None


class PaymentLockReleaseRequest(BaseModel):
    signature: str


class EmergencyOverrideCreateRequest(BaseModel):
    override_type: str
    override_scope: str
    override_reason: str
    override_duration_minutes: int
    estimated_risk_value: Optional[str] = None


class EmergencyOverrideOut(BaseModel):
    override_id: int
    override_type: str
    override_scope: str
    override_status: str
    override_reason: str
    estimated_risk_value: Optional[str] = None
    start_time: datetime
    end_time: Optional[datetime] = None


class AuditLogOut(BaseModel):
    audit_id: int
    module_name: str
    action_type: str
    entity_type: str
    entity_id: Optional[str] = None
    performed_by: str
    action_time: datetime
    risk_level: str

