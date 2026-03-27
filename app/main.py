from fastapi import FastAPI
from app.config import settings

def create_app() -> FastAPI:
    app = FastAPI(
        title=settings.PROJECT_NAME,
        openapi_url=f"{settings.API_V1_STR}/openapi.json",
        description="Schema QA and Monitoring API MVP",
        version="1.0.0"
    )

    @app.get("/health", tags=["system"])
    def health_check():
        return {"status": "ok", "environment": settings.ENVIRONMENT}

    from app.api.v1.api import api_router
    app.include_router(api_router, prefix=settings.API_V1_STR)

    return app

    return app

app = create_app()
