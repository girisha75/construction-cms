from sqlalchemy import Column, String, Float, Boolean, DateTime
import uuid
from datetime import datetime
from ..database import Base

class Engineer(Base):
    __tablename__ = "engineers"

    Engineer_ID = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    Full_Name = Column(String, nullable=False)
    Role = Column(String, nullable=False)
    Rating = Column(Float, default=0.0)
    Location = Column(String, nullable=False)
    Experience_Years = Column(String)  # e.g., "8+ Years"
    Skills = Column(String) # Storing as comma-separated
    Salary_Range = Column(String)
    Availability_Status = Column(String, default="Available") # Available, Busy, Unavailable
    Match_Score = Column(Float, default=0.0)
    Profile_Image_URL = Column(String)
    
    # Contact Details (Requested)
    Email = Column(String, unique=True, nullable=False)
    Phone_Number = Column(String)
    LinkedIn_URL = Column(String)
    
    Last_Active = Column(DateTime, default=datetime.utcnow)
    Is_Verified = Column(Boolean, default=False)
