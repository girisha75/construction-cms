from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, Text
from sqlalchemy.orm import relationship
from ..database import Base
from datetime import datetime
import uuid

class Project(Base):
    __tablename__ = "projects"

    id = Column(Integer, primary_key=True, index=True)
    Project_ID = Column(String, unique=True, index=True, default=lambda: str(uuid.uuid4()))
    Project_Code = Column(String, unique=True, index=True)
    Project_Name = Column(String)
    Project_Type = Column(String) # Apartment, Mall, Commercial
    Country = Column(String)
    City = Column(String)
    Progress_Percentage = Column(Float, default=0.0)
    Approved_Budget = Column(Float, default=0.0)
    Actual_Spend = Column(Float, default=0.0)
    Schedule_Status = Column(String, default="OnTrack") # OnTrack, Delay, Critical
    Risk_Level = Column(String, default="Low") # Low, Medium, High
    Last_Updated = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    owner_id = Column(Integer, ForeignKey("users.id"))
    owner = relationship("User", back_populates="projects")

class Approval(Base):
    __tablename__ = "approvals"

    id = Column(Integer, primary_key=True, index=True)
    Approval_ID = Column(Integer, unique=True, index=True)
    Approval_Type = Column(String) # Payment, Vendor, Material, Budget
    Project_Name = Column(String)
    Requested_By = Column(String)
    Requested_Amount = Column(Float, default=0.0)
    Currency = Column(String, default="INR")
    Risk_Flag = Column(String, default="Normal") # Normal, High
    Status = Column(String, default="Pending") # Pending, Approved, Rejected
    Timestamp = Column(DateTime, default=datetime.utcnow)

class Alert(Base):
    __tablename__ = "alerts"

    id = Column(Integer, primary_key=True, index=True)
    Alert_ID = Column(Integer, unique=True, index=True)
    Alert_Category = Column(String) # Cost, Safety, Security
    Severity = Column(String) # Low, High, Critical
    Alert_Message = Column(Text)
    Project_Reference = Column(String)
    Generated_Time = Column(DateTime, default=datetime.utcnow)
