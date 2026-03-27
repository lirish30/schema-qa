import uuid
from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy import String, ForeignKey, Integer, Text
from sqlalchemy.dialects.postgresql import JSONB
from app.db.base_class import Base

class ValidationResult(Base):
    __tablename__ = "validation_results"
    job_id: Mapped[uuid.UUID] = mapped_column(ForeignKey("analysis_jobs.id"), unique=True)
    score: Mapped[int] = mapped_column(Integer)
    
    issues: Mapped[list["Issue"]] = relationship("Issue", back_populates="validation_result")
    deployment_recommendation: Mapped["DeploymentRecommendation | None"] = relationship("DeploymentRecommendation", back_populates="validation_result", uselist=False)

class Issue(Base):
    __tablename__ = "issues"
    validation_id: Mapped[uuid.UUID] = mapped_column(ForeignKey("validation_results.id"))
    family: Mapped[str] = mapped_column(String, index=True)
    severity: Mapped[str] = mapped_column(String)
    explanation: Mapped[str] = mapped_column(Text)
    evidence: Mapped[dict] = mapped_column(JSONB)
    remediation_step: Mapped[str] = mapped_column(Text)
    
    validation_result: Mapped["ValidationResult"] = relationship("ValidationResult", back_populates="issues")

class DeploymentRecommendation(Base):
    __tablename__ = "deployment_recommendations"
    validation_id: Mapped[uuid.UUID] = mapped_column(ForeignKey("validation_results.id"), unique=True)
    recommendation_text: Mapped[str] = mapped_column(Text)
    risk_level: Mapped[str] = mapped_column(String)
    
    validation_result: Mapped["ValidationResult"] = relationship("ValidationResult", back_populates="deployment_recommendation")
