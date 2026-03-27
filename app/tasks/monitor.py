from app.core.celery_app import celery_app
from app.db.session import SessionLocal
from app.models.monitor import Monitor, MonitorRun, Alert
from app.models.analysis_job import AnalysisJob
from app.services.webhook import trigger_webhook

@celery_app.task(bind=True)
def run_monitor_check(self, monitor_id: str):
    db = SessionLocal()
    monitor = db.query(Monitor).filter(Monitor.id == monitor_id).first()
    if not monitor or not monitor.is_active:
        db.close()
        return

    try:
        new_job = AnalysisJob(
            workspace_id=monitor.workspace_id,
            url=monitor.url,
            page_type_hint=monitor.page_type,
            status="pending"
        )
        db.add(new_job)
        db.commit()
        
        run = MonitorRun(
            monitor_id=monitor.id,
            job_id=new_job.id
        )
        db.add(run)
        db.commit()
        
        # Trigger the fetch pipeline
        celery_app.send_task("app.tasks.fetch.fetch_url", args=[str(new_job.id), monitor.url, False])
        
    except Exception as e:
        pass
    finally:
        db.close()
