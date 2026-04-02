from sqlalchemy import Column, Integer, String, JSON, DateTime
from sqlalchemy.sql import func
from ..database import Base

class CmsSection(Base):
    __tablename__ = "cms_sections"

    id = Column(Integer, primary_key=True, index=True)
    section_key = Column(String(100), unique=True, index=True, nullable=False) # 'hero_title', 'features', 'demo_teaser'
    content = Column(JSON, nullable=False) # {'title': 'Build Smarter...', 'subtitle': '...'}
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())

    def __repr__(self):
        return f"<CmsSection(key='{self.section_key}', content={self.content})>"
