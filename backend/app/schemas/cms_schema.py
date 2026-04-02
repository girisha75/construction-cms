from pydantic import BaseModel
from typing import Dict, Any, Optional, List
from datetime import datetime

class CmsSectionBase(BaseModel):
    section_key: str
    content: Dict[str, Any]

class CmsSectionCreate(CmsSectionBase):
    pass

class CmsSectionUpdate(BaseModel):
    content: Optional[Dict[str, Any]] = None

class CmsSectionOut(CmsSectionBase):
    id: int
    updated_at: datetime

    class Config:
        from_attributes = True

class LandingCmsContent(BaseModel):
    hero_title: str
    hero_subtitle: str
    features: List[Dict[str, str]]
    demo_teaser: str


