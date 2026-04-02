from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from ..database import get_db
from ..models.engineer import Engineer
from pydantic import BaseModel
from datetime import datetime

router = APIRouter()

class EngineerSchema(BaseModel):
    Engineer_ID: str
    Full_Name: str
    Role: str
    Rating: float
    Location: str
    Experience_Years: str
    Skills: str
    Salary_Range: str
    Availability_Status: str
    Match_Score: float
    Profile_Image_URL: str
    Email: str
    Phone_Number: Optional[str]
    LinkedIn_URL: Optional[str]
    Last_Active: datetime
    Is_Verified: bool

    class Config:
        from_attributes = True

@router.get("/", response_model=List[EngineerSchema])
def get_engineers(
    location: Optional[str] = Query(None, description="Filter by location (e.g., Chennai)"),
    db: Session = Depends(get_db)
):
    query = db.query(Engineer)
    if location:
        # Case-insensitive partial match
        query = query.filter(Engineer.Location.ilike(f"%{location}%"))
    return query.all()

class EngineerCreate(BaseModel):
    Full_Name: str
    Role: str
    Location: str
    Experience_Years: str
    Skills: str
    Salary_Range: str
    Email: str
    Phone_Number: Optional[str] = None
    LinkedIn_URL: Optional[str] = None
    Match_Score: float = 95.0
    Availability_Status: str = "Available"
    Profile_Image_URL: str = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150"

@router.post("/", response_model=EngineerSchema)
def create_engineer(engineer_data: EngineerCreate, db: Session = Depends(get_db)):
    new_engineer = Engineer(
        Full_Name=engineer_data.Full_Name,
        Role=engineer_data.Role,
        Location=engineer_data.Location,
        Experience_Years=engineer_data.Experience_Years,
        Skills=engineer_data.Skills,
        Salary_Range=engineer_data.Salary_Range,
        Email=engineer_data.Email,
        Phone_Number=engineer_data.Phone_Number,
        LinkedIn_URL=engineer_data.LinkedIn_URL,
        Match_Score=engineer_data.Match_Score,
        Availability_Status=engineer_data.Availability_Status,
        Profile_Image_URL=engineer_data.Profile_Image_URL,
        Rating=5.0,
        Is_Verified=True
    )
    db.add(new_engineer)
    db.commit()
    db.refresh(new_engineer)
    return new_engineer

@router.get("/{id}", response_model=EngineerSchema)
def get_engineer(id: str, db: Session = Depends(get_db)):
    engineer = db.query(Engineer).filter(Engineer.Engineer_ID == id).first()
    if not engineer:
        raise HTTPException(status_code=404, detail="Engineer Not Found in Structural Registry")
    return engineer
