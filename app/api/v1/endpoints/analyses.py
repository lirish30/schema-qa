from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel, HttpUrl
from app.db.session import get_db
from app.api.deps import get_current_workspace
from app.models.workspace import Workspace
from app.models.analysis_job import AnalysisJob
from app.models.validation import ValidationResult
from app.core.celery_app import celery_app
import uuid

router = APIRouter()

class AnalysisRequest(BaseModel):
    url: HttpUrl
    page_type_hint: str | None = None

@router.post("/", status_code=202)
def create_analysis(
    request: AnalysisRequest,
    db: Session = Depends(get_db),
    workspace: Workspace = Depends(get_current_workspace)
):
    job = AnalysisJob(
        workspace_id=workspace.id,
        url=str(request.url),
        page_type_hint=request.page_type_hint,
        status="pending"
    )
    db.add(job)
    db.commit()
    db.refresh(job)
    
    celery_app.send_task("app.tasks.fetch.fetch_url", args=[str(job.id), str(request.url), False])
    
    return {"job_id": job.id, "status": job.status}

@router.get("/{analysis_id}")
def get_analysis(
    analysis_id: uuid.UUID,
    db: Session = Depends(get_db),
    workspace: Workspace = Depends(get_current_workspace)
):
    job = db.query(AnalysisJob).filter(AnalysisJob.id == analysis_id, AnalysisJob.workspace_id == workspace.id).first()
    if not job:
        raise HTTPException(status_code=404, detail="Analysis not found")
        
    validation_result = db.query(ValidationResult).filter(ValidationResult.job_id == job.id).first()
        
    return {
        "job_id": job.id,
        "status": job.status,
        "url": job.url,
        "error_message": job.error_message,
        "results": {
            "validation_score": validation_result.score if validation_result else None,
            "issues": [
                {
                    "family": i.family,
                    "severity": i.severity,
                    "explanation": i.explanation,
                    "remediation_step": i.remediation_step
                } for i in validation_result.issues
            ] if validation_result else []
        }
    }
