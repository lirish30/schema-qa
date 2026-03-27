import uuid
from datetime import datetime
from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy import String, ForeignKey, DateTime, Boolean
from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy.sql import func
from app.db.base_class import Base

class Monitor(Base):
    __tablename__ = "monitors"
    url: Mapped[str] = mapped_column(String, index=True)
    page_type: Mapped[str] = mapped_column(String)
    schedule: Mapped[str] = mapped_column(String) # daily, weekly, hourly
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)
    
    workspace_id: Mapped[uuid.UUID] = mapped_column(ForeignKey("workspaces.id"))
    site_id: Mapped[uuid.UUID] = mapped_column(ForeignKey("sites.id"))
    baseline_job_id: Mapped[uuid.UUID | None] = mapped_column(ForeignKey("analysis_jobs.id"), nullable=True)
    
    workspace: Mapped["Workspace"] = relationship("Workspace")
    site: Mapped["Site"] = relationship("Site")
    
    runs: Mapped[list["MonitorRun"]] = relationship("MonitorRun", back_populates="monitor")

class MonitorRun(Base):
    __tablename__ = "monitor_runs"
    monitor_id: Mapped[uuid.UUID] = mapped_column(ForeignKey("monitors.id"))
    job_id: Mapped[uuid.UUID] = mapped_column(ForeignKey("analysis_jobs.id"))
    drift_detected: Mapped[bool] = mapped_column(Boolean, default=False)
    drift_summary: Mapped[dict | None] = mapped_column(JSONB, nullable=True)
    
    monitor: Mapped["Monitor"] = relationship("Monitor", back_populates="runs")
    job: Mapped["AnalysisJob"] = relationship("AnalysisJob")

class Alert(Base):
    __tablename__ = "alerts"
    monitor_run_id: Mapped[uuid.UUID] = mapped_column(ForeignKey("monitor_runs.id"))
    status: Mapped[str] = mapped_column(String, default="triggered") # triggered, resolved
    
    monitor_run: Mapped["MonitorRun"] = relationship("MonitorRun")
