from pydantic import BaseModel
from datetime import datetime
from typing import Optional, List

class ProjectBase(BaseModel):
    Project_Code: str
    Project_Name: str
    Project_Type: str
    Country: str
    City: str
    Approved_Budget: float
    Schedule_Status: Optional[str] = "OnTrack"
    Risk_Level: Optional[str] = "Low"

class ProjectCreate(ProjectBase):
    pass

class ProjectUpdate(BaseModel):
    Progress_Percentage: Optional[float] = None
    Actual_Spend: Optional[float] = None
    Schedule_Status: Optional[str] = None
    Risk_Level: Optional[str] = None

class ProjectResponse(ProjectBase):
    Project_ID: str
    Progress_Percentage: float
    Actual_Spend: float
    Schedule_Status: str
    Risk_Level: str
    Last_Updated: datetime

    class Config:
        from_attributes = True

class ApprovalSchema(BaseModel):
    Approval_ID: Optional[int] = None
    Approval_Type: str
    Project_Name: str
    Requested_By: str
    Requested_Amount: float
    Currency: str
    Risk_Flag: str
    Status: str
    Timestamp: datetime

    class Config:
        from_attributes = True

class AlertSchema(BaseModel):
    Alert_ID: Optional[int] = None
    Alert_Category: str
    Severity: str
    Alert_Message: str
    Project_Reference: str
    Generated_Time: datetime

    class Config:
        from_attributes = True

class GlobalDashboardSummary(BaseModel):
    KPIs: dict
    Projects: List[ProjectResponse]
    Approvals: List[ApprovalSchema]
    Alerts: List[AlertSchema]
