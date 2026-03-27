from app.core.celery_app import celery_app
from app.db.session import SessionLocal
from app.models.analysis_job import AnalysisJob
from app.models.validation import ValidationResult, Issue, DeploymentRecommendation
from app.services.validator import validate_graphs, calculate_score

@celery_app.task(bind=True)
def run_validation(self, job_id: str):
    db = SessionLocal()
    job = db.query(AnalysisJob).filter(AnalysisJob.id == job_id).first()
    if not job:
        db.close()
        return
        
    try:
        if not job.existing_markup_graph or not job.extraction_result:
            raise ValueError("Missing prerequisite data (extraction/markup inventory).")
            
        existing_array = job.existing_markup_graph.raw_jsonld_array
        page_type = job.extraction_result.page_type
        visible_entities = job.extraction_result.extracted_entities
        
        raw_issues = validate_graphs(existing_array, page_type, visible_entities)
        score = calculate_score(raw_issues)
        
        validation_result = ValidationResult(
            job_id=job.id,
            score=score
        )
        db.add(validation_result)
        db.flush()
        
        for ri in raw_issues:
            issue = Issue(
                validation_id=validation_result.id,
                family=ri["family"],
                severity=ri["severity"],
                explanation=ri["explanation"],
                evidence=ri["evidence"],
                remediation_step=ri["remediation_step"]
            )
            db.add(issue)
            
        rec = DeploymentRecommendation(
            validation_id=validation_result.id,
            recommendation_text="Deploy suggested JSON-LD graph." if score < 80 else "Markup is healthy.",
            risk_level="high" if score < 50 else "low"
        )
        db.add(rec)
            
        job.status = "completed"
        db.commit()
    except Exception as e:
        job.status = "failed"
        job.error_message = f"Validation failed: {str(e)}"
        db.commit()
    finally:
        db.close()
