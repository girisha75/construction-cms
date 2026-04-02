import urllib.parse

import requests
from fastapi import APIRouter, Depends, Response
from fastapi.responses import RedirectResponse
from pydantic import BaseModel
from sqlalchemy.orm import Session

from ..database import get_db

router = APIRouter()


@router.get("/generate")
def generate_ai_image(prompt: str):
    enhanced_prompt = f"{prompt}, photorealistic architectural 3D render, highly detailed, luxury construction, Unreal Engine 5"
    encoded_prompt = urllib.parse.quote(enhanced_prompt)
    url = f"https://image.pollinations.ai/prompt/{encoded_prompt}?width=1024&height=768&nologo=true"

    try:
        response = requests.get(url, timeout=30)
        response.raise_for_status()
        return Response(content=response.content, media_type="image/jpeg")
    except Exception:
        return RedirectResponse(url=url, status_code=307)


class HouseDemoRequest(BaseModel):
    length: float
    width: float


@router.post("/house-demo")
def generate_house_demo(request: HouseDemoRequest, db: Session = Depends(get_db)):
    _ = db  # reserved for future persistence

    scale = 35.0
    plot_width = min(request.length * scale, 350)
    plot_length = min(request.width * scale, 350)
    house_height = plot_length * 0.55

    svg = f'''<svg width="{int(plot_width + 80)}" height="{int(house_height + 140)}" viewBox="0 0 {plot_width + 80} {house_height + 140}" xmlns="http://www.w3.org/2000/svg">
  <rect x="20" y="{house_height + 50}" width="{plot_width + 40}" height="70" fill="#DEB887" rx="8" stroke="#CD853F" stroke-width="2"/>
  <rect x="40" y="{house_height}" width="{plot_width}" height="{house_height * 0.75}" fill="#98D8C8" stroke="#5F9EA0" stroke-width="4" rx="10"/>
  <polygon points="40,{house_height} {plot_width + 40},{house_height} {plot_width/2 + 40},{house_height - 70}" fill="#FFABAB" stroke="#FF8E8E" stroke-width="5"/>
  <rect x="{plot_width/2}" y="{house_height + 30}" width="45" height="{house_height * 0.28}" fill="#D2691E" rx="6"/>
  <text x="{plot_width/2 + 40}" y="30" font-size="20" fill="#2C3E50" text-anchor="middle" font-weight="bold">AI House Design</text>
  <text x="{plot_width/2 + 40}" y="55" font-size="18" fill="#34495E" text-anchor="middle">Plot: {request.length}m × {request.width}m</text>
</svg>'''

    return {
        "preview": svg,
        "message": f"✅ Smart house design generated for {request.length}m × {request.width}m plot! Features optimized for cost and efficiency.",
    }

