from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from fastapi.security import OAuth2PasswordRequestForm
from app.database import get_db
from app.schemas.user_schema import UserOut, UserCreate, Token

router = APIRouter()

@router.post("/login", response_model=Token)
async def login_for_access_token(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    # Authenticate user from database
    # user = authenticate_user(db, form_data.username, form_data.password)
    # if not user:
    raise HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Authentication required. Please login with valid credentials.",
        headers={"WWW-Authenticate": "Bearer"},
    )

@router.post("/signup", response_model=UserOut)
async def create_user(user: UserCreate, db: Session = Depends(get_db)):
    # Write logic to create user in DB
    raise HTTPException(status_code=501, detail="Signup logic is under maintenance.")

@router.get("/me", response_model=UserOut)
async def read_users_me():
    # Fetch current user from token
    raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="User not authenticated.")
