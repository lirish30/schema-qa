from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy import String, Boolean
from app.db.base_class import Base

class Workspace(Base):
    __tablename__ = "workspaces"
    name: Mapped[str] = mapped_column(String, index=True)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)
    
    users: Mapped[list["User"]] = relationship("User", back_populates="workspace")
    api_keys: Mapped[list["ApiKey"]] = relationship("ApiKey", back_populates="workspace")
    sites: Mapped[list["Site"]] = relationship("Site", back_populates="workspace")
    events: Mapped[list["UsageEvent"]] = relationship("UsageEvent", back_populates="workspace")
