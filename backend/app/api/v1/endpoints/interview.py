"""
Interview API endpoints
"""
import os
import shutil
from datetime import datetime
from typing import List
from fastapi import APIRouter, File, UploadFile, HTTPException, Form, Query
from fastapi.responses import FileResponse
import asyncio

from backend.app.models.interview import (
    ResumeInfoResponse,
    QuestionResponse,
    InterviewQuestion,
    TranscriptionResponse,
    AnswerEvaluationRequest,
    AnswerEvaluationResponse,
    InterviewSubmissionRequest,
    InterviewSubmissionResponse,
    InterviewResult,
    InterviewListResponse
)
from backend.app.services.interview_service import interview_service
from backend.app.core.config import settings
from utils.load_content import load_content

router = APIRouter()


@router.post("/upload-resume", response_model=ResumeInfoResponse)
async def upload_resume(
    file: UploadFile = File(...),
    job_description: str = Form(None)
):
    """
    Upload resume PDF and extract candidate information
    """
    # Validate file type
    if not file.filename.endswith('.pdf'):
        raise HTTPException(status_code=400, detail="Only PDF files are supported")
    
    # Create upload directory
    os.makedirs(settings.UPLOAD_DIR, exist_ok=True)
    
    # Save uploaded file
    file_path = os.path.join(settings.UPLOAD_DIR, f"{datetime.now().timestamp()}_{file.filename}")
    
    try:
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
        
        # Extract text from PDF
        resume_content = load_content(file_path)
        
        if not resume_content or not resume_content.strip():
            raise HTTPException(
                status_code=400,
                detail="Could not extract text from resume. Please ensure your PDF is readable."
            )
        
        # Process resume (pass job_description to store with candidate)
        candidate_id, name, resume_highlights = await interview_service.process_resume(
            resume_content, 
            job_description=job_description or ""
        )
        
        return ResumeInfoResponse(
            candidate_id=candidate_id,
            name=name,
            resume_highlights=resume_highlights,
            uploaded_at=datetime.now()
        )
    
    except Exception as e:
        # Clean up file if processing failed
        if os.path.exists(file_path):
            os.remove(file_path)
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/questions/{candidate_id}", response_model=QuestionResponse)
async def get_interview_questions(
    candidate_id: str,
    job_description: str = Query(None),
    max_questions: int = Query(5, ge=1, le=10)
):
    """
    Get interview questions for a candidate
    Generates personalized questions based on resume and job description using AI
    Requires both resume highlights and job description - no dummy questions
    """
    from backend.app.database.json_db import db
    
    candidate = db.get_candidate(candidate_id)
    if not candidate:
        raise HTTPException(status_code=404, detail="Candidate not found")
    
    # Validate job description is provided
    if not job_description or not job_description.strip():
        raise HTTPException(
            status_code=400,
            detail="Job description is required to generate personalized interview questions. "
                   "Please provide a job description."
        )
    
    # Validate resume highlights exist
    if not candidate.get("resume_highlights") or not candidate["resume_highlights"].strip():
        raise HTTPException(
            status_code=400,
            detail="Resume highlights are missing. Please upload the resume again."
        )
    
    try:
        questions = await interview_service.get_interview_questions(
            candidate_id=candidate_id,
            resume_highlights=candidate["resume_highlights"],
            job_description=job_description,
            num_questions=max_questions
        )
        
        return QuestionResponse(
            candidate_id=candidate_id,
            questions=[InterviewQuestion(**q) for q in questions],
            total_questions=len(questions)
        )
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Failed to generate AI questions: {str(e)}. "
                   "Please check your API keys and try again."
        )


@router.post("/transcribe-audio", response_model=TranscriptionResponse)
async def transcribe_audio(
    candidate_id: str = Form(...),
    question_id: int = Form(...),
    audio_file: UploadFile = File(...)
):
    """
    Transcribe audio file to text
    """
    # Create audio directory
    audio_dir = os.path.join(settings.AUDIO_DIR, candidate_id)
    os.makedirs(audio_dir, exist_ok=True)
    
    # Save audio file
    audio_filename = f"{candidate_id}_q{question_id}_{datetime.now().timestamp()}.wav"
    audio_path = os.path.join(audio_dir, audio_filename)
    
    try:
        with open(audio_path, "wb") as buffer:
            shutil.copyfileobj(audio_file.file, buffer)
        
        # Transcribe audio
        transcript = await interview_service.transcribe_audio(audio_path)
        
        # Get audio duration (approximate)
        import wave
        try:
            with wave.open(audio_path, 'r') as wav_file:
                frames = wav_file.getnframes()
                rate = wav_file.getframerate()
                duration = frames / float(rate)
        except:
            duration = 0.0
        
        return TranscriptionResponse(
            candidate_id=candidate_id,
            question_id=question_id,
            transcript=transcript,
            duration=duration
        )
    
    except Exception as e:
        if os.path.exists(audio_path):
            os.remove(audio_path)
        raise HTTPException(status_code=500, detail=f"Transcription failed: {str(e)}")


@router.post("/evaluate-answer", response_model=AnswerEvaluationResponse)
async def evaluate_answer(request: AnswerEvaluationRequest):
    """
    Evaluate candidate's answer and get next question
    Uses AI to generate personalized feedback based on resume and job description
    """
    from backend.app.database.json_db import db
    
    candidate = db.get_candidate(request.candidate_id)
    if not candidate:
        raise HTTPException(status_code=404, detail="Candidate not found")
    
    # Get job description from candidate data (stored during resume upload)
    job_description = candidate.get("job_description", "")
    if not job_description:
        # Fallback: try to get from interview data
        interviews = db.get_interviews_by_candidate(request.candidate_id)
        if interviews:
            job_description = interviews[0].get("job_description", "")
    
    # Since we evaluate AFTER all questions are complete, always treat as last question
    # This prevents generating next questions and focuses only on feedback
    is_last_question = True
    
    try:
        result = await interview_service.evaluate_answer(
            candidate_id=request.candidate_id,
            question_id=request.question_id,
            question_text=request.question_text,
            answer_transcript=request.answer_transcript,
            job_description=job_description,
            resume_highlights=candidate["resume_highlights"],
            is_last_question=is_last_question
        )
        
        # Validate result has required fields
        if "score" not in result or "feedback" not in result:
            raise ValueError("Invalid evaluation result: missing score or feedback")
        
        next_question = None
        if result.get("next_question"):
            next_question = InterviewQuestion(**result["next_question"])
        
        return AnswerEvaluationResponse(
            candidate_id=request.candidate_id,
            question_id=request.question_id,
            score=float(result["score"]),
            feedback=str(result["feedback"]),
            next_question=next_question
        )
    
    except Exception as e:
        import traceback
        error_details = traceback.format_exc()
        print(f"Evaluate answer error: {error_details}")
        raise HTTPException(status_code=500, detail=f"Evaluation failed: {str(e)}")


@router.post("/submit-interview", response_model=InterviewSubmissionResponse)
async def submit_interview(request: InterviewSubmissionRequest):
    """
    Submit completed interview
    """
    try:
        # Convert conversations to dict format, ensuring evaluation key is correct
        conversations_list = []
        for conv in request.conversations:
            conv_dict = conv.dict() if hasattr(conv, 'dict') else conv
            # Normalize evaluation key (handle both "evaluation" and "Evaluation")
            if "evaluation" in conv_dict and "Evaluation" not in conv_dict:
                conv_dict["Evaluation"] = conv_dict["evaluation"]
            conversations_list.append(conv_dict)
        
        interview_id = interview_service.submit_interview(
            candidate_id=request.candidate_id,
            conversations=conversations_list,
            job_description=request.job_description
        )
        
        # Get the interview to return details
        interview = interview_service.get_interview_result(interview_id)
        
        # Handle datetime conversion
        created_at = interview.get("created_at")
        if isinstance(created_at, str):
            try:
                created_at = datetime.fromisoformat(created_at.replace('Z', '+00:00'))
            except:
                created_at = datetime.now()
        elif not isinstance(created_at, datetime):
            created_at = datetime.now()
        
        return InterviewSubmissionResponse(
            interview_id=interview_id,
            candidate_name=interview.get("name", "Unknown"),
            overall_score=interview.get("overall_score", 0.0),
            total_questions=len(interview.get("conversations", [])),
            created_at=created_at,
            message="Interview submitted successfully"
        )
    
    except Exception as e:
        import traceback
        error_details = traceback.format_exc()
        print(f"Submit interview error: {error_details}")
        raise HTTPException(status_code=500, detail=f"Submission failed: {str(e)}")


@router.get("/results/{interview_id}", response_model=InterviewResult)
async def get_interview_results(interview_id: str):
    """
    Get interview results by ID
    """
    try:
        interview = interview_service.get_interview_result(interview_id)
        
        # Normalize conversations from database format (capitalized) to model format (lowercase)
        normalized_conversations = []
        for conv in interview.get("conversations", []):
            normalized_conv = {
                "question": conv.get("Question", conv.get("question", "")),
                "candidate_answer": conv.get("Candidate Answer", conv.get("Candidate_Answer", conv.get("candidate_answer", ""))),
                "evaluation": float(conv.get("Evaluation", conv.get("evaluation", 0))),
                "feedback": conv.get("Feedback", conv.get("feedback", "No feedback provided"))
            }
            normalized_conversations.append(normalized_conv)
        
        # Normalize interview data and handle datetime conversion
        created_at = interview.get("created_at")
        if isinstance(created_at, str):
            try:
                created_at = datetime.fromisoformat(created_at.replace('Z', '+00:00'))
            except:
                created_at = datetime.now()
        elif not isinstance(created_at, datetime):
            created_at = datetime.now()
        
        updated_at = interview.get("updated_at")
        if isinstance(updated_at, str):
            try:
                updated_at = datetime.fromisoformat(updated_at.replace('Z', '+00:00'))
            except:
                updated_at = datetime.now()
        elif not isinstance(updated_at, datetime):
            updated_at = datetime.now()
        
        normalized_interview = {
            "interview_id": interview.get("interview_id", ""),
            "candidate_id": interview.get("candidate_id", ""),
            "name": interview.get("name", "Unknown"),
            "created_at": created_at,
            "updated_at": updated_at,
            "job_description": interview.get("job_description"),
            "resume_highlights": interview.get("resume_highlights", ""),
            "conversations": normalized_conversations,
            "overall_score": float(interview.get("overall_score", 0)),
            "status": interview.get("status", "completed")
        }
        
        return InterviewResult(**normalized_interview)
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))
    except Exception as e:
        import traceback
        error_details = traceback.format_exc()
        print(f"Get interview results error: {error_details}")
        raise HTTPException(status_code=500, detail=f"Failed to retrieve interview: {str(e)}")


@router.get("/interviews", response_model=InterviewListResponse)
async def get_all_interviews(
    page: int = Query(1, ge=1),
    page_size: int = Query(10, ge=1, le=100)
):
    """
    Get all interviews with pagination
    """
    try:
        interviews, total = interview_service.get_all_interviews(page=page, page_size=page_size)
        
        # Normalize interview data to match Pydantic model
        normalized_interviews = []
        for interview in interviews:
            # Normalize conversations from database format (capitalized) to model format (lowercase)
            normalized_conversations = []
            for conv in interview.get("conversations", []):
                normalized_conv = {
                    "question": conv.get("Question", conv.get("question", "")),
                    "candidate_answer": conv.get("Candidate Answer", conv.get("Candidate_Answer", conv.get("candidate_answer", ""))),
                    "evaluation": float(conv.get("Evaluation", conv.get("evaluation", 0))),
                    "feedback": conv.get("Feedback", conv.get("feedback", "No feedback provided"))
                }
                normalized_conversations.append(normalized_conv)
            
            # Normalize interview data and handle datetime conversion
            created_at = interview.get("created_at")
            if isinstance(created_at, str):
                try:
                    created_at = datetime.fromisoformat(created_at.replace('Z', '+00:00'))
                except:
                    created_at = datetime.now()
            elif not isinstance(created_at, datetime):
                created_at = datetime.now()
            
            updated_at = interview.get("updated_at")
            if isinstance(updated_at, str):
                try:
                    updated_at = datetime.fromisoformat(updated_at.replace('Z', '+00:00'))
                except:
                    updated_at = datetime.now()
            elif not isinstance(updated_at, datetime):
                updated_at = datetime.now()
            
            normalized_interview = {
                "interview_id": interview.get("interview_id", ""),
                "candidate_id": interview.get("candidate_id", ""),
                "name": interview.get("name", "Unknown"),
                "created_at": created_at,
                "updated_at": updated_at,
                "job_description": interview.get("job_description"),
                "resume_highlights": interview.get("resume_highlights", ""),
                "conversations": normalized_conversations,
                "overall_score": float(interview.get("overall_score", 0)),
                "status": interview.get("status", "completed")
            }
            normalized_interviews.append(normalized_interview)
        
        return InterviewListResponse(
            interviews=[InterviewResult(**i) for i in normalized_interviews],
            total=total,
            page=page,
            page_size=page_size
        )
    except Exception as e:
        import traceback
        error_details = traceback.format_exc()
        print(f"Get interviews error: {error_details}")
        raise HTTPException(status_code=500, detail=f"Failed to retrieve interviews: {str(e)}")

