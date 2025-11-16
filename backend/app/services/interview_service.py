"""
Interview service - business logic for interview workflow
"""
import os
import sys
from typing import List, Dict, Any, Tuple
from datetime import datetime

# Add parent directory to path to import utils
sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(__file__)))))

from utils.basic_details import extract_resume_info_using_llm
from utils.analyze_candidate import (
    analyze_candidate_response_and_generate_new_question,
    get_feedback_of_candidate_response
)
from utils.transcript_audio import transcribe_with_speechmatics
from utils.text_to_speech import speak_text
from utils.evaluation import get_overall_evaluation_score
from utils.generate_questions import generate_initial_questions
from backend.app.database.json_db import db


class InterviewService:
    """Service for handling interview operations"""
    
    def __init__(self):
        self.max_questions = 5
        self.default_questions = [
            "Tell me about a time you led a team in a crisis situation.",
            "Describe a challenging project where you had to work with limited resources.",
            "How do you handle conflicts between team members?",
            "What motivates you in your professional career?",
            "Tell me about your experience with safety protocols and compliance."
        ]
    
    async def process_resume(self, resume_content: str, job_description: str = "") -> Tuple[str, str, str]:
        """
        Extract candidate information from resume
        Returns: (candidate_id, name, resume_highlights)
        """
        # Extract info using LLM
        name, resume_highlights = extract_resume_info_using_llm(resume_content)
        
        # Create candidate record in database (store job description too)
        candidate_id = db.create_candidate(name, resume_highlights, job_description)
        
        return candidate_id, name, resume_highlights
    
    async def get_interview_questions(
        self, 
        candidate_id: str,
        resume_highlights: str,
        job_description: str = None,
        num_questions: int = 5
    ) -> List[Dict[str, Any]]:
        """
        Generate interview questions based on resume and job description using AI
        This will ALWAYS use AI to generate personalized questions - no dummy questions
        """
        # Validate inputs
        if not resume_highlights or not resume_highlights.strip():
            raise ValueError(
                "Resume highlights are required. Please ensure the resume was processed correctly."
            )
        
        if not job_description or not job_description.strip():
            raise ValueError(
                "Job description is required to generate personalized interview questions. "
                "Please provide a job description."
            )
        
        # Generate questions using AI - no fallback to dummy questions
        questions = await generate_initial_questions(
            resume_highlights=resume_highlights.strip(),
            job_description=job_description.strip(),
            num_questions=num_questions
        )
        
        # Validate we got questions
        if not questions or len(questions) == 0:
            raise ValueError(
                "Failed to generate interview questions. "
                "Please check your API configuration and try again."
            )
        
        # Mark candidate as interview started
        db.update_candidate(candidate_id, {"interview_started": True})
        
        return questions
    
    async def transcribe_audio(self, audio_file_path: str) -> str:
        """
        Transcribe audio file to text
        """
        transcript = transcribe_with_speechmatics(audio_file_path)
        return transcript
    
    async def evaluate_answer(
        self,
        candidate_id: str,
        question_id: int,
        question_text: str,
        answer_transcript: str,
        job_description: str = "",
        resume_highlights: str = "",
        is_last_question: bool = False
    ) -> Dict[str, Any]:
        """
        STRICTLY evaluate candidate's answer using AI
        This function ensures thorough analysis before proceeding
        
        Returns: {score, feedback, next_question (optional)}
        """
        # Validate inputs
        if not answer_transcript or len(answer_transcript.strip()) < 10:
            raise ValueError("Answer transcript is too short. Please provide a more detailed response.")
        
        # Get candidate info
        candidate = db.get_candidate(candidate_id)
        if not candidate:
            raise ValueError(f"Candidate not found: {candidate_id}")
        
        if not resume_highlights:
            resume_highlights = candidate.get("resume_highlights", "")
        
        if not job_description:
            job_description = candidate.get("job_description", "")
        
        # Ensure we have required context
        if not resume_highlights:
            raise ValueError("Resume highlights are required for evaluation")
        
        if is_last_question:
            # Just get feedback for last question (no next question needed)
            feedback = await get_feedback_of_candidate_response(
                question_text,
                answer_transcript,
                job_description,
                resume_highlights
            )
            
            # Validate feedback quality
            if not feedback.get("feedback") or len(feedback.get("feedback", "")) < 50:
                raise ValueError("Feedback generation failed - received invalid or too short feedback")
            
            return {
                "score": float(feedback["score"]),
                "feedback": str(feedback["feedback"]),
                "next_question": None
            }
        else:
            # Get feedback FIRST, then generate next question
            # This ensures proper analysis before moving forward
            next_question_text, feedback = await analyze_candidate_response_and_generate_new_question(
                question_text,
                answer_transcript,
                resume_highlights,
                job_description
            )
            
            # Validate feedback quality
            if not feedback.get("feedback") or len(feedback.get("feedback", "")) < 50:
                raise ValueError("Feedback generation failed - received invalid or too short feedback")
            
            return {
                "score": float(feedback["score"]),
                "feedback": str(feedback["feedback"]),
                "next_question": {
                    "question_id": question_id + 1,
                    "question_text": str(next_question_text),
                    "hint": "Continue with your detailed response."
                }
            }
    
    def submit_interview(
        self,
        candidate_id: str,
        conversations: List[Dict[str, Any]],
        job_description: str = None
    ) -> str:
        """
        Submit completed interview and calculate overall score
        Returns: interview_id
        """
        # Get candidate info
        candidate = db.get_candidate(candidate_id)
        if not candidate:
            raise ValueError(f"Candidate not found: {candidate_id}")
        
        # Calculate overall score
        overall_score = get_overall_evaluation_score(conversations)
        
        # Normalize conversation format - ensure Evaluation key exists
        normalized_conversations = []
        for conv in conversations:
            normalized_conv = dict(conv)
            # Ensure Evaluation key exists (handle both lowercase and uppercase)
            if "evaluation" in normalized_conv and "Evaluation" not in normalized_conv:
                normalized_conv["Evaluation"] = normalized_conv["evaluation"]
            elif "Evaluation" not in normalized_conv:
                normalized_conv["Evaluation"] = 0
            # Ensure all required fields exist
            if "question" not in normalized_conv:
                normalized_conv["question"] = normalized_conv.get("Question", "")
            if "candidate_answer" not in normalized_conv:
                normalized_conv["candidate_answer"] = normalized_conv.get("Candidate Answer", normalized_conv.get("Candidate_Answer", ""))
            if "feedback" not in normalized_conv:
                normalized_conv["feedback"] = normalized_conv.get("Feedback", "No feedback provided")
            
            # Format for database (use capital keys as per schema)
            normalized_conversations.append({
                "Question": normalized_conv.get("question", ""),
                "Candidate Answer": normalized_conv.get("candidate_answer", ""),
                "Evaluation": float(normalized_conv.get("Evaluation", 0)),
                "Feedback": normalized_conv.get("feedback", "No feedback provided")
            })
        
        # Prepare interview data
        interview_data = {
            "candidate_id": candidate_id,
            "name": candidate["name"],
            "resume_highlights": candidate["resume_highlights"],
            "job_description": job_description or "Not provided",
            "conversations": normalized_conversations,
            "overall_score": round(overall_score, 2),
            "status": "completed",
            "total_questions": len(normalized_conversations),
            "created_at": datetime.now().isoformat(),
            "updated_at": datetime.now().isoformat()
        }
        
        # Save to database
        interview_id = db.create_interview(interview_data)
        
        return interview_id
    
    def get_interview_result(self, interview_id: str) -> Dict[str, Any]:
        """Get interview results by ID"""
        interview = db.get_interview(interview_id)
        if not interview:
            raise ValueError(f"Interview not found: {interview_id}")
        return interview
    
    def get_all_interviews(self, page: int = 1, page_size: int = 10) -> Tuple[List[Dict[str, Any]], int]:
        """Get all interviews with pagination"""
        offset = (page - 1) * page_size
        interviews, total = db.get_all_interviews(limit=page_size, offset=offset)
        return interviews, total


# Global service instance
interview_service = InterviewService()

