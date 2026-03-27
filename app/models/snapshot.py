import uuid
from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy import ForeignKey, Text, Integer
from app.db.base_class import Base

class FetchSnapshot(Base):
    __tablename__ = "fetch_snapshots"
    job_id: Mapped[uuid.UUID] = mapped_column(ForeignKey("analysis_jobs.id"), unique=True)
    status_code: Mapped[int] = mapped_column(Integer)
    raw_html: Mapped[str] = mapped_column(Text)
    
    job: Mapped["AnalysisJob"] = relationship("AnalysisJob", back_populates="fetch_snapshot")

class RenderSnapshot(Base):
    __tablename__ = "render_snapshots"
    job_id: Mapped[uuid.UUID] = mapped_column(ForeignKey("analysis_jobs.id"), unique=True)
    rendered_html: Mapped[str] = mapped_column(Text)
    
    job: Mapped["AnalysisJob"] = relationship("AnalysisJob", back_populates="render_snapshot")
