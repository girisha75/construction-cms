from sqlalchemy.orm import Session
from app.database import SessionLocal, engine, Base
from app.models.project import Project, Approval, Alert
from app.models.user import User
from app.models.engineer import Engineer
import uuid

def seed():
    # Ensure all tables exist
    Base.metadata.create_all(bind=engine)
    
    db = SessionLocal()
    
    # Check if Project data exists
    if db.query(Project).count() == 0:
        # Create a user (owner master)
        owner = User(
            username="arun_master",
            email="arun.kumar@buildnova-enterprise.com",
            hashed_password="hashed_placeholder_pwd",
            is_active=True,
            is_superuser=True
        )
        db.add(owner)
        db.commit()
        db.refresh(owner)

        # Seed Projects
        p1 = Project(
            Project_ID=str(uuid.uuid4()),
            Project_Code="BN-DXB-001",
            Project_Name="The Sky-Tower Dubai",
            Project_Type="Residential High-Rise",
            Country="UAE",
            City="Dubai",
            Approved_Budget=850000000.0,
            Actual_Spend=420000000.0,
            Progress_Percentage=48.5,
            Schedule_Status="OnTrack",
            Risk_Level="Low",
            owner_id=owner.id
        )

        p2 = Project(
            Project_ID=str(uuid.uuid4()),
            Project_Code="BN-SIN-042",
            Project_Name="Marina Gateway",
            Project_Type="Commercial Mall",
            Country="Singapore",
            City="Singapore",
            Approved_Budget=1200000000.0,
            Actual_Spend=980000000.0,
            Progress_Percentage=72.0,
            Schedule_Status="Delay",
            Risk_Level="Medium",
            owner_id=owner.id
        )

        p3 = Project(
            Project_ID=str(uuid.uuid4()),
            Project_Code="BN-LDN-009",
            Project_Name="Thames Regency",
            Project_Type="Luxury Apartment",
            Country="UK",
            City="London",
            Approved_Budget=450000000.0,
            Actual_Spend=380000000.0,
            Progress_Percentage=82.0,
            Schedule_Status="OnTrack",
            Risk_Level="Low",
            owner_id=owner.id
        )

        db.add_all([p1, p2, p3])
        db.commit()

        # Seed Approvals
        a1 = Approval(
            Approval_ID=28012,
            Approval_Type="Global Payment",
            Project_Name="The Sky-Tower Dubai",
            Requested_By="Sarah Chen (CFO)",
            Requested_Amount=4500000.0,
            Currency="USD",
            Risk_Flag="High",
            Status="Pending"
        )

        a2 = Approval(
            Approval_ID=28013,
            Approval_Type="Structural Variation",
            Project_Name="Marina Gateway",
            Requested_By="Marcus Thorne (Chief Engineer)",
            Requested_Amount=0.0,
            Currency="INR",
            Risk_Flag="Normal",
            Status="Pending"
        )

        db.add_all([a1, a2])
        db.commit()

        # Seed Alerts
        al1 = Alert(
            Alert_ID=902,
            Alert_Category="Financial Anomaly",
            Severity="Critical",
            Alert_Message="Budget ceiling breach detected: Actual spend at Marina Gateway exceeded projected Q1 allowance by 12%. Immediate review required.",
            Project_Reference="BN-SIN-042",
        )

        al2 = Alert(
            Alert_ID=903,
            Alert_Category="Security Breach",
            Severity="High",
            Alert_Message="Unauthorized access attempt detected at Project Sky-Tower’s central node (Dubai HQ). Global IP Locked.",
            Project_Reference="BN-DXB-001",
        )

        db.add_all([al1, al2])
        db.commit()

    # Seed Engineers Independent Check
    if db.query(Engineer).count() == 0:
        # Seed Engineers
        e1 = Engineer(
            Full_Name="Vikram Seth",
            Role="Lead Structural Engineer",
            Rating=4.9,
            Location="Mumbai",
            Experience_Years="8+ Years",
            Skills="BIM, AutoCAD, ETABS, Steel Design",
            Salary_Range="₹ 20L - ₹ 35L",
            Availability_Status="Available",
            Match_Score=94.5,
            Profile_Image_URL="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150",
            Email="vikram.seth@buildnova.in",
            Phone_Number="+91 98765 43210",
            LinkedIn_URL="linkedin.com/in/vseth-structure",
            Is_Verified=True
        )

        e2 = Engineer(
            Full_Name="Sarah Chen",
            Role="Senior BIM Coordinator",
            Rating=4.7,
            Location="Singapore",
            Experience_Years="6 Years",
            Skills="Revit, Navisworks, Python, Dynamo",
            Salary_Range="$90k - $130k",
            Availability_Status="Busy",
            Match_Score=88.0,
            Profile_Image_URL="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150",
            Email="schen.bim@sg.buildnova.com",
            Phone_Number="+65 8234 5678",
            LinkedIn_URL="linkedin.com/in/sarah-chen-bim",
            Is_Verified=True
        )

        e3 = Engineer(
            Full_Name="Arun Kumar",
            Role="Civil Systems Architect",
            Rating=4.8,
            Location="Chennai",
            Experience_Years="12 Years",
            Skills="Project Management, SAP2000, Geotechnical",
            Salary_Range="₹ 30L - ₹ 45L",
            Availability_Status="Available",
            Match_Score=91.2,
            Profile_Image_URL="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150&h=150",
            Email="arun.kumar.sys@engineer.in",
            Phone_Number="+91 94440 12345",
            LinkedIn_URL="linkedin.com/in/arunkumar-civil",
            Is_Verified=True
        )

        e4 = Engineer(
            Full_Name="Kavya Reddy",
            Role="Geology Consultant",
            Rating=4.6,
            Location="Bangalore",
            Experience_Years="5 Years",
            Skills="Soil Analysis, Site Surveying, Core Drilling",
            Salary_Range="₹ 15L - ₹ 22L",
            Availability_Status="Available",
            Match_Score=84.5,
            Profile_Image_URL="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150&h=150",
            Email="kavya.geotech@consulting.com",
            Phone_Number="+91 99001 23456",
            LinkedIn_URL="linkedin.com/in/kavya-reddy-geo",
            Is_Verified=True
        )

        db.add_all([e1, e2, e3, e4])
        db.commit()

    print("Database seeded successfully with executive master data.")

if __name__ == "__main__":
    seed()
