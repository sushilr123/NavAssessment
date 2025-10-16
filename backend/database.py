from sqlalchemy import create_engine, Column, String, Integer, Float, DateTime, Text
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from datetime import datetime
import os

DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./autism_assessment.db")

engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False} if "sqlite" in DATABASE_URL else {})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

class AssessmentRecord(Base):
    """Database model for storing assessment records"""
    __tablename__ = "assessments"
    
    id = Column(String, primary_key=True, index=True)
    timestamp = Column(DateTime, default=datetime.utcnow)
    
    # Input data
    age = Column(Integer)
    eye_contact = Column(Integer)
    speech_level = Column(Integer)
    social_response = Column(Integer)
    sensory_reactions = Column(Integer)
    child_name = Column(String, nullable=True)
    parent_name = Column(String, nullable=True)
    additional_notes = Column(Text, nullable=True)
    
    # Output data (stored as JSON strings)
    focus_areas = Column(Text)
    therapy_goals = Column(Text)
    activities = Column(Text)
    additional_recommendations = Column(Text, nullable=True)
    confidence_score = Column(Float, nullable=True)

def init_db():
    """Initialize database tables"""
    Base.metadata.create_all(bind=engine)

def get_db():
    """Get database session"""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
