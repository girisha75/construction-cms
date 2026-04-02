from __future__ import annotations

import uuid
from datetime import datetime

from sqlalchemy import Boolean, Column, DateTime, Integer, String, Text

from app.database import Base


class OwnerAuth(Base):
    __tablename__ = "owner_auth_master"

    id = Column(Integer, primary_key=True, index=True)
    Owner_ID = Column(String, unique=True, index=True, default=lambda: str(uuid.uuid4()))

    Owner_Name = Column(String(150), default="Owner")
    Login_Username = Column(String, unique=True, index=True, nullable=False)
    Password_Hash = Column(String, nullable=False)

    Owner_Status = Column(String, default="Active")  # Active / Suspended
    Account_Lock_Status = Column(Boolean, default=False)
    Failed_Login_Attempts = Column(Integer, default=0)

    MFA_Enabled = Column(Boolean, default=True)
    MFA_Primary_Method = Column(String, default="OTP")  # OTP/App/Biometric
    MFA_Retry_Limit = Column(Integer, default=2)
    OTP_Expiry_Time = Column(Integer, default=300)  # seconds

    Emergency_Freeze = Column(Boolean, default=False)
    Emergency_PIN_Hash = Column(String, nullable=True)

    Last_Login_Time = Column(DateTime, nullable=True)
    Last_Action_Time = Column(DateTime, nullable=True)
    Created_Time = Column(DateTime, default=datetime.utcnow)


class MfaChallenge(Base):
    __tablename__ = "owner_mfa_challenge"

    id = Column(Integer, primary_key=True, index=True)
    Challenge_ID = Column(String, unique=True, index=True, default=lambda: str(uuid.uuid4()))
    Owner_ID = Column(String, index=True, nullable=False)

    MFA_Method = Column(String, default="OTP")
    OTP_Hash = Column(String, nullable=True)
    OTP_Expires_At = Column(DateTime, nullable=True)
    Attempts = Column(Integer, default=0)
    Verified = Column(Boolean, default=False)

    Device_ID = Column(String, nullable=True)
    IP_Address = Column(String, nullable=True)
    Geo_Location = Column(String, nullable=True)

    Created_Time = Column(DateTime, default=datetime.utcnow)


class TrustedDevice(Base):
    __tablename__ = "owner_device_location_security"

    id = Column(Integer, primary_key=True, index=True)
    Owner_ID = Column(String, index=True, nullable=False)
    Device_ID = Column(String, unique=True, index=True, nullable=False)
    Device_Trusted = Column(Boolean, default=False)

    Country = Column(String, nullable=True)
    City = Column(String, nullable=True)
    Geo_Risk_Level = Column(String, default="Low")  # Low/Medium/High
    New_Location_Flag = Column(Boolean, default=False)

    Last_Active = Column(DateTime, default=datetime.utcnow)


class OwnerSession(Base):
    __tablename__ = "owner_session_management"

    id = Column(Integer, primary_key=True, index=True)
    Session_ID = Column(String, unique=True, index=True, default=lambda: str(uuid.uuid4()))
    Owner_ID = Column(String, index=True, nullable=False)
    Device_ID = Column(String, nullable=True)

    Session_Start_Time = Column(DateTime, default=datetime.utcnow)
    Last_Activity = Column(DateTime, default=datetime.utcnow)
    Session_Status = Column(String, default="Active")  # Active/Revoked
    Expiry_Time = Column(DateTime, nullable=True)


class PaymentLockMaster(Base):
    __tablename__ = "payment_lock_master"

    id = Column(Integer, primary_key=True, index=True)
    Lock_ID = Column(Integer, unique=True, index=True, nullable=False)
    Owner_ID = Column(String, index=True, nullable=False)

    Lock_Level = Column(String, default="Global")  # Global/Project/Vendor
    Lock_Status = Column(String, default="Active")  # Active/Released
    Lock_Reason = Column(Text, nullable=True)
    Lock_Start_Time = Column(DateTime, default=datetime.utcnow)
    Lock_End_Time = Column(DateTime, nullable=True)
    Created_Time = Column(DateTime, default=datetime.utcnow)


class EmergencyOverrideMaster(Base):
    __tablename__ = "emergency_override_master"

    id = Column(Integer, primary_key=True, index=True)
    Override_ID = Column(Integer, unique=True, index=True, nullable=False)
    Owner_ID = Column(String, index=True, nullable=False)

    Override_Type = Column(String, default="System")  # Payment/Approval/System
    Override_Level = Column(String, default="Global")  # Global/Project/Vendor
    Override_Status = Column(String, default="Active")  # Active/Expired/Terminated
    Override_Reason = Column(Text, nullable=False)
    Risk_Value = Column(String, nullable=True)

    Start_Time = Column(DateTime, default=datetime.utcnow)
    End_Time = Column(DateTime, nullable=True)
    Created_Time = Column(DateTime, default=datetime.utcnow)


class AuditMasterLog(Base):
    __tablename__ = "audit_master_log"

    id = Column(Integer, primary_key=True, index=True)
    Audit_ID = Column(Integer, unique=True, index=True, nullable=False)

    Module_Name = Column(String, nullable=False)
    Action_Type = Column(String, nullable=False)  # Create/Update/Approve/Reject/Lock/Unlock/etc
    Entity_Type = Column(String, nullable=False)
    Entity_ID = Column(String, nullable=True)

    Performed_By = Column(String, nullable=False)  # OWNER/SYSTEM
    Owner_ID = Column(String, index=True, nullable=True)

    Action_Time = Column(DateTime, default=datetime.utcnow)
    Risk_Level = Column(String, default="Low")
    Immutable_Flag = Column(Boolean, default=True)

    Before_State = Column(Text, nullable=True)  # JSON string
    After_State = Column(Text, nullable=True)  # JSON string
    Data_Hash = Column(String, nullable=True)

