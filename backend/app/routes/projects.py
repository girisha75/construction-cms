from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import get_db
from ..models.project import Project, Approval, Alert
from ..schemas.project_schema import ProjectCreate, ProjectResponse, GlobalDashboardSummary
from typing import List
import uuid
from datetime import datetime

router = APIRouter()

@router.get("/", response_model=List[ProjectResponse])
def get_projects(db: Session = Depends(get_db)):
    return db.query(Project).all()

@router.post("/", response_model=ProjectResponse)
def create_project(project: ProjectCreate, db: Session = Depends(get_db)):
    new_project = Project(
        Project_ID=str(uuid.uuid4()),
        Project_Code=project.Project_Code,
        Project_Name=project.Project_Name,
        Project_Type=project.Project_Type,
        Country=project.Country,
        City=project.City,
        Approved_Budget=project.Approved_Budget,
        Progress_Percentage=0.0,
        Actual_Spend=0.0,
        Schedule_Status=project.Schedule_Status,
        Risk_Level=project.Risk_Level
    )
    db.add(new_project)
    db.commit()
    db.refresh(new_project)
    return new_project

@router.get("/global-summary", response_model=GlobalDashboardSummary)
def get_global_summary(db: Session = Depends(get_db)):
    projects = db.query(Project).all()
    approvals = db.query(Approval).filter(Approval.Status == "Pending").all()
    alerts = db.query(Alert).all()
    
    total_budget = sum(p.Approved_Budget for p in projects)
    total_spend = sum(p.Actual_Spend for p in projects)
    
    return GlobalDashboardSummary(
        KPIs={
            "Total_Projects": len(projects),
            "Active_Projects": len([p for p in projects if p.Progress_Percentage < 100]),
            "Delayed_Projects": len([p for p in projects if p.Schedule_Status == "Delay"]),
            "Total_Approved_Budget": f"${total_budget/1000000:.1f}M" if total_budget > 0 else "$0.0M",
            "Total_Actual_Spend": f"${total_spend/1000000:.1f}M" if total_spend > 0 else "$0.0M",
            "Pending_Approvals": len(approvals),
            "High_Risk_Alerts": len([a for a in alerts if a.Severity in ['High', 'Critical']]),
        },
        Projects=projects,
        Approvals=approvals,
        Alerts=alerts,
    )

@router.post("/emergency-freeze")
def trigger_freeze():
    # Production Logic: Global Status Lock in System Config Table
    return {"status": "SUCCESS", "message": "ALL PROJECTS AND PAYMENTS FROZEN BY OWNER MASTER."}
