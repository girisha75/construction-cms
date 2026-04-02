from __future__ import annotations

from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.orm import Session

from app.core.security import decode_access_token
from app.database import get_db
from app.models.owner import OwnerAuth, OwnerSession


oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/owner/login")


def get_current_owner(db: Session = Depends(get_db), token: str = Depends(oauth2_scheme)) -> OwnerAuth:
    try:
        payload = decode_access_token(token)
    except ValueError:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token")

    subject = payload.get("sub")
    if subject != "OWNER":
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token subject")

    owner = db.query(OwnerAuth).first()
    if not owner or owner.Owner_Status != "Active" or owner.Account_Lock_Status:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Owner access unavailable")

    return owner


def require_active_session(
    db: Session = Depends(get_db), token: str = Depends(oauth2_scheme), owner: OwnerAuth = Depends(get_current_owner)
) -> OwnerAuth:
    # Optional session enforcement: if we can find Session_ID in token, validate it.
    # For now, token subject "OWNER" is treated as authenticated.
    return owner

