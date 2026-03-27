# Import all the models here so Alembic can discover them
from app.db.base_class import Base
from app.models.workspace import Workspace
from app.models.user import User
from app.models.api_key import ApiKey
from app.models.site import Site
from app.models.usage_event import UsageEvent
from app.models.analysis_job import AnalysisJob
from app.models.snapshot import FetchSnapshot, RenderSnapshot
from app.models.extraction import ExtractionResult, ExistingMarkupGraph, SuggestedMarkupGraph
from app.models.validation import ValidationResult, Issue, DeploymentRecommendation
from app.models.monitor import Monitor, MonitorRun, Alert
from app.models.webhook import WebhookEndpoint
