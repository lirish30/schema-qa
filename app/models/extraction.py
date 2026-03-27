import uuid
from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy import String, ForeignKey
from sqlalchemy.dialects.postgresql import JSONB
from app.db.base_class import Base

class ExtractionResult(Base):
    __tablename__ = "extraction_results"
    job_id: Mapped[uuid.UUID] = mapped_column(ForeignKey("analysis_jobs.id"), unique=True)
    page_type: Mapped[str] = mapped_column(String, index=True)
    confidence: Mapped[str] = mapped_column(String) # high, medium, low
    
    extracted_entities: Mapped[dict] = mapped_column(JSONB)
    
    job: Mapped["AnalysisJob"] = relationship("AnalysisJob", back_populates="extraction_result")

class ExistingMarkupGraph(Base):
    __tablename__ = "existing_markup_graphs"
    job_id: Mapped[uuid.UUID] = mapped_column(ForeignKey("analysis_jobs.id"), unique=True)
    raw_jsonld_array: Mapped[list] = mapped_column(JSONB)
    
    job: Mapped["AnalysisJob"] = relationship("AnalysisJob", back_populates="existing_markup_graph")

class SuggestedMarkupGraph(Base):
    __tablename__ = "suggested_markup_graphs"
    job_id: Mapped[uuid.UUID] = mapped_column(ForeignKey("analysis_jobs.id"), unique=True)
    suggested_jsonld: Mapped[dict] = mapped_column(JSONB)
    
    job: Mapped["AnalysisJob"] = relationship("AnalysisJob")
