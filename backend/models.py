from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime

class AssessmentInput(BaseModel):
    """Input model for child assessment data"""
    age: int = Field(..., ge=1, le=18, description="Child's age in years")
    eyeContact: int = Field(..., ge=1, le=5, description="Eye contact level (1-5)")
    speechLevel: int = Field(..., ge=1, le=5, description="Speech development level (1-5)")
    socialResponse: int = Field(..., ge=1, le=5, description="Social response level (1-5)")
    sensoryReactions: int = Field(..., ge=1, le=5, description="Sensory reaction level (1-5)")
    childName: Optional[str] = Field(None, description="Optional child's name")
    parentName: Optional[str] = Field(None, description="Optional parent's name")
    additionalNotes: Optional[str] = Field(None, description="Additional observations")

    class Config:
        json_schema_extra = {
            "example": {
                "age": 5,
                "eyeContact": 3,
                "speechLevel": 2,
                "socialResponse": 3,
                "sensoryReactions": 4,
                "childName": "John",
                "parentName": "Jane Doe",
                "additionalNotes": "Child shows interest in music"
            }
        }

class AssessmentOutput(BaseModel):
    """Output model for AI analysis results"""
    id: str
    timestamp: datetime
    inputData: AssessmentInput
    focusAreas: List[str]
    therapyGoals: List[str]
    activities: List[str]
    additionalRecommendations: Optional[str] = None
    confidenceScore: Optional[float] = None

    class Config:
        json_schema_extra = {
            "example": {
                "id": "550e8400-e29b-41d4-a716-446655440000",
                "timestamp": "2025-10-15T10:30:00",
                "inputData": {
                    "age": 5,
                    "eyeContact": 3,
                    "speechLevel": 2,
                    "socialResponse": 3,
                    "sensoryReactions": 4
                },
                "focusAreas": ["Speech Development", "Sensory Processing"],
                "therapyGoals": [
                    "Improve verbal communication skills",
                    "Enhance sensory integration",
                    "Develop social interaction abilities"
                ],
                "activities": [
                    "Daily 15-minute speech practice with visual aids",
                    "Sensory play with different textures"
                ],
                "additionalRecommendations": "Consider consulting a speech therapist"
            }
        }

class HealthResponse(BaseModel):
    """Health check response"""
    status: str
    message: str
    timestamp: datetime
