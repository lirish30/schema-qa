import uuid
from typing import TYPE_CHECKING
if TYPE_CHECKING:
    from app.models.workspace import Workspace
    from app.models.snapshot import FetchSnapshot, RenderSnapshot
    from app.models.extraction import ExtractionResult, ExistingMarkupGraph
from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy import String, ForeignKey
from app.db.base_class import Base

class AnalysisJob(Base):
    __tablename__ = "analysis_jobs"
    status: Mapped[str] = mapped_column(String, default="pending", index=True) # pending, fetching, extracting, validating, completed, failed
    url: Mapped[str] = mapped_column(String)
    page_type_hint: Mapped[str | None] = mapped_column(String, nullable=True)
    error_message: Mapped[str | None] = mapped_column(String, nullable=True)
    
    workspace_id: Mapped[uuid.UUID] = mapped_column(ForeignKey("workspaces.id"))
    workspace: Mapped["Workspace"] = relationship("Workspace")
    
    fetch_snapshot: Mapped["FetchSnapshot | None"] = relationship("FetchSnapshot", back_populates="job", uselist=False)
    render_snapshot: Mapped["RenderSnapshot | None"] = relationship("RenderSnapshot", back_populates="job", uselist=False)
    
    extraction_result: Mapped["ExtractionResult | None"] = relationship("ExtractionResult", back_populates="job", uselist=False)
    existing_markup_graph: Mapped["ExistingMarkupGraph | None"] = relationship("ExistingMarkupGraph", back_populates="job", uselist=False)
