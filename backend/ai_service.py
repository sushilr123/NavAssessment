import os
from typing import Dict, List
from dotenv import load_dotenv
import json

# Load environment variables
load_dotenv()

class AIService:
    """Service for AI model integration (OpenAI/Gemini)"""
    
    def __init__(self):
        self.provider = os.getenv("AI_PROVIDER", "openai").lower()
        self.openai_api_key = os.getenv("OPENAI_API_KEY")
        self.gemini_api_key = os.getenv("GEMINI_API_KEY")
        
        if self.provider == "openai" and self.openai_api_key:
            try:
                from openai import OpenAI
                self.client = OpenAI(api_key=self.openai_api_key)
                self.model = os.getenv("MODEL_NAME", "gpt-4")
            except ImportError:
                print("Warning: OpenAI library not installed. Install with: pip install openai")
                self.client = None
        elif self.provider == "gemini" and self.gemini_api_key:
            try:
                import google.generativeai as genai
                genai.configure(api_key=self.gemini_api_key)
                self.client = genai.GenerativeModel('gemini-pro')
            except ImportError:
                print("Warning: Google Generative AI library not installed. Install with: pip install google-generativeai")
                self.client = None
        else:
            print("Warning: No valid AI provider configured. Using mock responses.")
            self.client = None

    def create_prompt(self, assessment_data: Dict) -> str:
        """Create a structured prompt for the AI model"""
        prompt = f"""You are an expert pediatric developmental therapist specializing in autism spectrum assessment. 

Analyze the following child behavioral assessment data and provide structured recommendations:

Child's Age: {assessment_data['age']} years
Eye Contact Level: {assessment_data['eyeContact']}/5 (1=Poor, 5=Excellent)
Speech Development: {assessment_data['speechLevel']}/5 (1=Non-verbal, 5=Age-appropriate)
Social Response: {assessment_data['socialResponse']}/5 (1=Minimal, 5=Strong)
Sensory Reactions: {assessment_data['sensoryReactions']}/5 (1=Severe difficulties, 5=Normal)

Based on this assessment, provide:

1. **Focus Areas**: List 2-3 key developmental areas that need attention
2. **Therapy Goals**: Provide exactly 3 specific, achievable therapy goals
3. **Activities**: Suggest exactly 2 practical activities that parents/therapists can implement
4. **Additional Recommendations**: Brief general guidance

Please respond in the following JSON format:
{{
    "focusAreas": ["area1", "area2", "area3"],
    "therapyGoals": ["goal1", "goal2", "goal3"],
    "activities": ["activity1", "activity2"],
    "additionalRecommendations": "general guidance text"
}}

Be empathetic, specific, and practical in your recommendations. Focus on early intervention strategies."""
        
        return prompt

    async def analyze_assessment(self, assessment_data: Dict) -> Dict:
        """Analyze assessment data using AI model"""
        
        prompt = self.create_prompt(assessment_data)
        
        try:
            if self.provider == "openai" and self.client:
                response = self.client.chat.completions.create(
                    model=self.model,
                    messages=[
                        {"role": "system", "content": "You are an expert pediatric developmental therapist specializing in autism spectrum assessment. Always respond with valid JSON."},
                        {"role": "user", "content": prompt}
                    ],
                    temperature=0.7,
                    max_tokens=1000
                )
                
                result_text = response.choices[0].message.content.strip()
                
                # Extract JSON from response
                if "```json" in result_text:
                    result_text = result_text.split("```json")[1].split("```")[0].strip()
                elif "```" in result_text:
                    result_text = result_text.split("```")[1].split("```")[0].strip()
                
                result = json.loads(result_text)
                return result
                
            elif self.provider == "gemini" and self.client:
                response = self.client.generate_content(prompt)
                result_text = response.text.strip()
                
                # Extract JSON from response
                if "```json" in result_text:
                    result_text = result_text.split("```json")[1].split("```")[0].strip()
                elif "```" in result_text:
                    result_text = result_text.split("```")[1].split("```")[0].strip()
                
                result = json.loads(result_text)
                return result
            
            else:
                # Return mock data if no AI provider is configured
                return self.get_mock_analysis(assessment_data)
                
        except Exception as e:
            print(f"AI Analysis Error: {str(e)}")
            # Fallback to mock data
            return self.get_mock_analysis(assessment_data)

    def get_mock_analysis(self, assessment_data: Dict) -> Dict:
        """Generate mock analysis based on assessment scores"""
        
        age = assessment_data['age']
        eye_contact = assessment_data['eyeContact']
        speech = assessment_data['speechLevel']
        social = assessment_data['socialResponse']
        sensory = assessment_data['sensoryReactions']
        
        focus_areas = []
        therapy_goals = []
        activities = []
        
        # Determine focus areas based on scores
        if speech <= 2:
            focus_areas.append("Speech and Language Development")
            therapy_goals.append("Develop expressive language skills through daily 15-minute structured play")
            activities.append("Use picture cards and visual aids for vocabulary building (10 minutes daily)")
        
        if eye_contact <= 2:
            focus_areas.append("Social Communication and Eye Contact")
            therapy_goals.append("Improve eye contact during interactions by using engaging activities")
            activities.append("Play face-to-face games like peek-a-boo or bubble play to encourage eye contact")
        
        if social <= 2:
            focus_areas.append("Social Interaction and Reciprocity")
            therapy_goals.append("Enhance turn-taking and social engagement through structured play")
        
        if sensory <= 2:
            focus_areas.append("Sensory Processing and Integration")
            therapy_goals.append("Build tolerance to sensory inputs through gradual exposure")
        
        # Ensure we have at least 2 focus areas
        if len(focus_areas) < 2:
            focus_areas.append("Emotional Regulation and Self-Awareness")
        
        # Ensure we have exactly 3 therapy goals
        while len(therapy_goals) < 3:
            if len(therapy_goals) == 1:
                therapy_goals.append("Foster independence in daily routines with visual schedules")
            elif len(therapy_goals) == 2:
                therapy_goals.append("Strengthen joint attention and shared experiences with caregivers")
        
        # Ensure we have exactly 2 activities
        if len(activities) < 2:
            activities.append("Create a sensory-friendly space with calming activities like playdough or water play")
        
        additional_recs = f"For a {age}-year-old child, early intervention is crucial. Consider consulting with a multidisciplinary team including speech therapists, occupational therapists, and developmental pediatricians. Maintain consistency in routines and use positive reinforcement strategies."
        
        return {
            "focusAreas": focus_areas[:3],
            "therapyGoals": therapy_goals[:3],
            "activities": activities[:2],
            "additionalRecommendations": additional_recs
        }

# Global AI service instance
ai_service = AIService()
