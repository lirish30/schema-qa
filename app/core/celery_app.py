from celery import Celery
from app.config import settings

celery_app = Celery(
    "schema_qa_worker",
    broker=settings.REDIS_URI,
    backend=settings.REDIS_URI
)

celery_app.conf.task_routes = {
    "app.tasks.fetch.*": "fetch-queue",
    "app.tasks.analyze.*": "analyze-queue",
}

celery_app.conf.update(
    task_serializer="json",
    accept_content=["json"],
    result_serializer="json",
    timezone="UTC",
    enable_utc=True,
)
