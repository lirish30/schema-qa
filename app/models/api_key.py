import uuid
from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy import String, Boolean, ForeignKey
from app.db.base_class import Base

class ApiKey(Base):
    __tablename__ = "api_keys"
    name: Mapped[str] = mapped_column(String)
    hashed_key: Mapped[str] = mapped_column(String, unique=True, index=True)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)
    workspace_id: Mapped[uuid.UUID] = mapped_column(ForeignKey("workspaces.id"))
    
    workspace: Mapped["Workspace"] = relationship("Workspace", back_populates="api_keys")
