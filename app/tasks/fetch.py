import httpx
from playwright.sync_api import sync_playwright
from app.core.celery_app import celery_app
from app.db.session import SessionLocal
from app.models.analysis_job import AnalysisJob
from app.models.snapshot import FetchSnapshot, RenderSnapshot

@celery_app.task(bind=True)
def fetch_url(self, job_id: str, url: str, use_js: bool = False):
    db = SessionLocal()
    job = db.query(AnalysisJob).filter(AnalysisJob.id == job_id).first()
    if not job:
        db.close()
        return
    
    try:
        job.status = "fetching"
        db.commit()

        # Regular HTTP Fetch
        response = httpx.get(url, timeout=10.0, follow_redirects=True)
        fetch_snapshot = FetchSnapshot(
            job_id=job.id,
            status_code=response.status_code,
            raw_html=response.text
        )
        db.add(fetch_snapshot)
        
        # JS Render (Playwright)
        if use_js:
            with sync_playwright() as p:
                browser = p.chromium.launch(headless=True)
                page = browser.new_page()
                page.goto(url, wait_until="domcontentloaded")
                content = page.content()
                browser.close()
                
                render_snapshot = RenderSnapshot(
                    job_id=job.id,
                    rendered_html=content
                )
                db.add(render_snapshot)
                
        job.status = "extracting"
        db.commit()
    except Exception as e:
        job.status = "failed"
        job.error_message = str(e)
        db.commit()
    finally:
        db.close()
        
    # Queue extraction task if successful
    if job.status == "extracting":
        celery_app.send_task("app.tasks.analyze.extract", args=[job_id])
