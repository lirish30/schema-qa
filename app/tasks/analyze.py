from app.core.celery_app import celery_app
from app.db.session import SessionLocal
from app.models.analysis_job import AnalysisJob
from app.models.snapshot import FetchSnapshot, RenderSnapshot
from app.models.extraction import ExtractionResult, ExistingMarkupGraph, SuggestedMarkupGraph
from app.services.extractor import extract_structured_data, extract_visible_entities
from app.services.classifier import classify_page_type
from app.services.mapper import generate_suggested_jsonld

@celery_app.task(bind=True)
def extract(self, job_id: str):
    db = SessionLocal()
    job = db.query(AnalysisJob).filter(AnalysisJob.id == job_id).first()
    if not job:
        db.close()
        return
        
    try:
        html = job.render_snapshot.rendered_html if job.render_snapshot else job.fetch_snapshot.raw_html
        url = job.url
        
        # 1. Classify Page Type
        page_type, confidence = classify_page_type(url, html, job.page_type_hint)
        
        # 2. Extract Visible Entities
        visible_entities = extract_visible_entities(html)
        
        extraction_result = ExtractionResult(
            job_id=job.id,
            page_type=page_type,
            confidence=confidence,
            extracted_entities=visible_entities
        )
        db.add(extraction_result)
        
        # 3. Existing Markup Inventory
        existing_jsonld = extract_structured_data(html, url)
        existing_graph = ExistingMarkupGraph(
            job_id=job.id,
            raw_jsonld_array=existing_jsonld
        )
        db.add(existing_graph)
        
        # 4. Generate Suggested Markup
        suggested_jsonld = generate_suggested_jsonld(page_type, visible_entities)
        suggested_graph = SuggestedMarkupGraph(
            job_id=job.id,
            suggested_jsonld=suggested_jsonld
        )
        db.add(suggested_graph)
        
        job.status = "validating"
        db.commit()
    except Exception as e:
        job.status = "failed"
        job.error_message = f"Extraction failed: {str(e)}"
        db.commit()
    finally:
        db.close()

    if job.status == "validating":
        celery_app.send_task("app.tasks.validate.run_validation", args=[job_id])
