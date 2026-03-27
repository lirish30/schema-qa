import uuid
from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy import String, ForeignKey
from app.db.base_class import Base

class Site(Base):
    __tablename__ = "sites"
    domain: Mapped[str] = mapped_column(String, index=True)
    workspace_id: Mapped[uuid.UUID] = mapped_column(ForeignKey("workspaces.id"))
    
    workspace: Mapped["Workspace"] = relationship("Workspace", back_populates="sites")
    events: Mapped[list["UsageEvent"]] = relationship("UsageEvent", back_populates="site")
