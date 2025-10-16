from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
import uuid
from datetime import datetime
import json
import os

from models import AssessmentInput, AssessmentOutput, HealthResponse
from ai_service import ai_service
from database import init_db, get_db, AssessmentRecord

# Initialize FastAPI app
app = FastAPI(
    title="AI Autism Screening & Therapy Recommendation API",
    description="Backend API for autism assessment and therapy recommendations using AI",
    version="1.0.0"
)

# Configure CORS
origins = os.getenv("CORS_ORIGINS", "http://localhost:3000,http://localhost:5173").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize database on startup
@app.on_event("startup")
async def startup_event():
    init_db()
    print("Database initialized successfully")
    print(f"AI Provider: {ai_service.provider}")

@app.get("/", response_model=HealthResponse)
async def root():
    """Root endpoint - Health check"""
    return HealthResponse(
        status="healthy",
        message="AI Autism Screening API is running",
        timestamp=datetime.utcnow()
    )

@app.get("/api/health", response_model=HealthResponse)
async def health_check():
    """Health check endpoint"""
    return HealthResponse(
        status="healthy",
        message="API is operational",
        timestamp=datetime.utcnow()
    )

@app.post("/api/analyze", response_model=AssessmentOutput)
async def analyze_assessment(
    assessment: AssessmentInput,
    db: Session = Depends(get_db)
):
    """
    Analyze child's behavioral assessment and return AI-generated recommendations
    
    - **age**: Child's age in years (1-18)
    - **eyeContact**: Eye contact level (1-5, where 1=Poor, 5=Excellent)
    - **speechLevel**: Speech development level (1-5, where 1=Non-verbal, 5=Age-appropriate)
    - **socialResponse**: Social response level (1-5, where 1=Minimal, 5=Strong)
    - **sensoryReactions**: Sensory reaction level (1-5, where 1=Severe difficulties, 5=Normal)
    """
    
    try:
        # Generate unique ID for this assessment
        assessment_id = str(uuid.uuid4())
        
        # Convert input to dict for AI processing
        assessment_dict = assessment.model_dump()
        
        # Get AI analysis
        ai_result = await ai_service.analyze_assessment(assessment_dict)
        
        # Create output response
        output = AssessmentOutput(
            id=assessment_id,
            timestamp=datetime.utcnow(),
            inputData=assessment,
            focusAreas=ai_result.get("focusAreas", []),
            therapyGoals=ai_result.get("therapyGoals", []),
            activities=ai_result.get("activities", []),
            additionalRecommendations=ai_result.get("additionalRecommendations"),
            confidenceScore=0.85  # Mock confidence score
        )
        
        # Save to database
        db_record = AssessmentRecord(
            id=assessment_id,
            timestamp=output.timestamp,
            age=assessment.age,
            eye_contact=assessment.eyeContact,
            speech_level=assessment.speechLevel,
            social_response=assessment.socialResponse,
            sensory_reactions=assessment.sensoryReactions,
            child_name=assessment.childName,
            parent_name=assessment.parentName,
            additional_notes=assessment.additionalNotes,
            focus_areas=json.dumps(output.focusAreas),
            therapy_goals=json.dumps(output.therapyGoals),
            activities=json.dumps(output.activities),
            additional_recommendations=output.additionalRecommendations,
            confidence_score=output.confidenceScore
        )
        
        db.add(db_record)
        db.commit()
        
        return output
        
    except Exception as e:
        print(f"Error processing assessment: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error processing assessment: {str(e)}")

@app.get("/api/assessments/{assessment_id}", response_model=AssessmentOutput)
async def get_assessment(assessment_id: str, db: Session = Depends(get_db)):
    """Retrieve a specific assessment by ID"""
    
    record = db.query(AssessmentRecord).filter(AssessmentRecord.id == assessment_id).first()
    
    if not record:
        raise HTTPException(status_code=404, detail="Assessment not found")
    
    # Reconstruct the output
    input_data = AssessmentInput(
        age=record.age,
        eyeContact=record.eye_contact,
        speechLevel=record.speech_level,
        socialResponse=record.social_response,
        sensoryReactions=record.sensory_reactions,
        childName=record.child_name,
        parentName=record.parent_name,
        additionalNotes=record.additional_notes
    )
    
    output = AssessmentOutput(
        id=record.id,
        timestamp=record.timestamp,
        inputData=input_data,
        focusAreas=json.loads(record.focus_areas),
        therapyGoals=json.loads(record.therapy_goals),
        activities=json.loads(record.activities),
        additionalRecommendations=record.additional_recommendations,
        confidenceScore=record.confidence_score
    )
    
    return output

@app.get("/api/assessments")
async def list_assessments(skip: int = 0, limit: int = 10, db: Session = Depends(get_db)):
    """List all assessments with pagination"""
    
    records = db.query(AssessmentRecord).order_by(AssessmentRecord.timestamp.desc()).offset(skip).limit(limit).all()
    
    assessments = []
    for record in records:
        assessments.append({
            "id": record.id,
            "timestamp": record.timestamp.isoformat(),
            "childName": record.child_name,
            "age": record.age,
            "focusAreas": json.loads(record.focus_areas)
        })
    
    return {
        "total": db.query(AssessmentRecord).count(),
        "skip": skip,
        "limit": limit,
        "assessments": assessments
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
