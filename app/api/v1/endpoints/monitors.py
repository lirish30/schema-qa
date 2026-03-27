from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel, HttpUrl
from app.db.session import get_db
from app.api.deps import get_current_workspace
from app.models.workspace import Workspace
from app.models.monitor import Monitor
from app.models.site import Site
import uuid

router = APIRouter()

class MonitorCreate(BaseModel):
    url: HttpUrl
    page_type: str
    schedule: str

@router.post("/", status_code=201)
def create_monitor(
    request: MonitorCreate,
    db: Session = Depends(get_db),
    workspace: Workspace = Depends(get_current_workspace)
):
    domain = request.url.host
    site = db.query(Site).filter(Site.domain == domain, Site.workspace_id == workspace.id).first()
    if not site:
        site = Site(domain=domain, workspace_id=workspace.id)
        db.add(site)
        db.commit()
    
    monitor = Monitor(
        url=str(request.url),
        page_type=request.page_type,
        schedule=request.schedule,
        workspace_id=workspace.id,
        site_id=site.id
    )
    db.add(monitor)
    db.commit()
    db.refresh(monitor)
    
    return {"monitor_id": monitor.id, "status": "created"}

@router.get("/")
def list_monitors(
    db: Session = Depends(get_db),
    workspace: Workspace = Depends(get_current_workspace)
):
    monitors = db.query(Monitor).filter(Monitor.workspace_id == workspace.id).all()
    return [{"id": m.id, "url": m.url, "schedule": m.schedule, "active": m.is_active} for m in monitors]
