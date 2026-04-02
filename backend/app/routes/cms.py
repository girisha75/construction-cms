from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import Dict, Any, List
from ..database import get_db
from ..models import cms
from ..schemas.cms_schema import LandingCmsContent

router = APIRouter(prefix="/cms", tags=["CMS"])

DEFAULT_CONTENT = {
    "hero_title": "Build Smarter, Faster, Better",
    "hero_subtitle": "All-in-one Construction Management Platform for Modern Builders",
    "features": [
        {"title": "👷 Engineer Finder", "desc": "AI-matched local experts for your project needs"},
        {"title": "🤖 AI House Design Generator", "desc": "Instant designs from plot dimensions"},
        {"title": "📊 Project Management", "desc": "BIM-integrated timeline & budget tracking"},
        {"title": "🔢 Smart Suggestions", "desc": "Cost-saving material & contractor recommendations"}
    ],
    "demo_teaser": "Try AI Design without login - enter your plot size!"
}

@router.get("/landing", response_model=LandingCmsContent)
def get_landing_content(db: Session = Depends(get_db)) -> LandingCmsContent:
    sections = db.query(cms.CmsSection).all()
    content = DEFAULT_CONTENT.copy()
    for section in sections:
        content[section.section_key] = section.content
    return LandingCmsContent(**content)
