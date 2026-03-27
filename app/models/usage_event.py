import uuid
from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy import String, ForeignKey, Integer
from app.db.base_class import Base

class UsageEvent(Base):
    __tablename__ = "usage_events"
    event_type: Mapped[str] = mapped_column(String, index=True)
    count: Mapped[int] = mapped_column(Integer, default=1)
    workspace_id: Mapped[uuid.UUID] = mapped_column(ForeignKey("workspaces.id"))
    site_id: Mapped[uuid.UUID | None] = mapped_column(ForeignKey("sites.id"), nullable=True)
    
    workspace: Mapped["Workspace"] = relationship("Workspace", back_populates="events")
    site: Mapped["Site | None"] = relationship("Site", back_populates="events")
