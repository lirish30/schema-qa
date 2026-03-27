import uuid
from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy import String, ForeignKey, Boolean
from sqlalchemy.dialects.postgresql import ARRAY
from app.db.base_class import Base

class WebhookEndpoint(Base):
    __tablename__ = "webhook_endpoints"
    url: Mapped[str] = mapped_column(String)
    secret: Mapped[str] = mapped_column(String) # For HMAC signing
    events: Mapped[list[str]] = mapped_column(ARRAY(String))
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)
    
    workspace_id: Mapped[uuid.UUID] = mapped_column(ForeignKey("workspaces.id"))
    workspace: Mapped["Workspace"] = relationship("Workspace")
