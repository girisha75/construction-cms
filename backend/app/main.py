from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import Base, engine
from app.models import owner, project, user  # noqa: F401
from app.routes import ai, auth, cms, engineers, owner_auth, owner_module1, projects, security

# Create DB tables (if using simple SQLite logic)
Base.metadata.create_all(bind=engine)

app = FastAPI(title="BuildNova CMS API")

# Configure CORS for local dev + Vite preview.
# Note: Browsers commonly send `Origin: null` for `file://` URLs.
localhost_origin_regex = r"^https?://(localhost|127\.0\.0\.1)(:\d+)?$"
app.add_middleware(
    CORSMiddleware,
    allow_origins=["null"],
    allow_origin_regex=localhost_origin_regex,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Core System Routes
app.include_router(auth.router, prefix="/auth", tags=["Authentication"])
app.include_router(owner_auth.router, prefix="/auth", tags=["Owner Authentication"])
app.include_router(projects.router, prefix="/projects", tags=["Projects"])
app.include_router(engineers.router, prefix="/engineers", tags=["Engineers"])
app.include_router(ai.router, prefix="/ai", tags=["AI Generation"])
app.include_router(cms.router)
app.include_router(security.router, prefix="/security", tags=["Security Console"])
app.include_router(owner_module1.router, prefix="/owner", tags=["Owner Master Control"])

@app.get("/")
def read_root():
    return {"status": "operational", "system": "BuildNova Centralized Construction Hub"}
