"""
Pydantic models for interview data
"""
from typing import List, Optional
from pydantic import BaseModel, Field
from datetime import datetime


class ResumeUploadRequest(BaseModel):
    """Request model for resume upload"""
    filename: str
    content_type: str = "application/pdf"


class ResumeInfoResponse(BaseModel):
    """Response model for extracted resume information"""
    candidate_id: str
    name: str
    resume_highlights: str
    uploaded_at: datetime


class InterviewQuestion(BaseModel):
    """Single interview question"""
    question_id: int
    question_text: str
    hint: Optional[str] = None


class QuestionResponse(BaseModel):
    """Response containing interview questions"""
    candidate_id: str
    questions: List[InterviewQuestion]
    total_questions: int


class AudioTranscriptionRequest(BaseModel):
    """Request model for audio transcription"""
    candidate_id: str
    question_id: int
    audio_filename: str


class TranscriptionResponse(BaseModel):
    """Response model for audio transcription"""
    candidate_id: str
    question_id: int
    transcript: str
    duration: float


class AnswerEvaluationRequest(BaseModel):
    """Request model for answer evaluation"""
    candidate_id: str
    question_id: int
    question_text: str
    answer_transcript: str
    audio_duration: float


class AnswerEvaluationResponse(BaseModel):
    """Response model for answer evaluation"""
    candidate_id: str
    question_id: int
    score: float
    feedback: str
    next_question: Optional[InterviewQuestion] = None


class ConversationEntry(BaseModel):
    """Single conversation entry in interview"""
    question: str
    candidate_answer: str
    evaluation: float
    feedback: str


class InterviewSubmissionRequest(BaseModel):
    """Request model for complete interview submission"""
    candidate_id: str
    name: str
    resume_highlights: str
    job_description: Optional[str] = None
    conversations: List[ConversationEntry]


class InterviewSubmissionResponse(BaseModel):
    """Response model for interview submission"""
    interview_id: str
    candidate_name: str
    overall_score: float
    total_questions: int
    created_at: datetime
    message: str


class InterviewResult(BaseModel):
    """Complete interview result"""
    interview_id: str
    candidate_id: str
    name: str
    created_at: datetime
    updated_at: datetime
    job_description: Optional[str] = None
    resume_highlights: str
    conversations: List[ConversationEntry]
    overall_score: float
    status: str = "completed"


class InterviewListResponse(BaseModel):
    """Response model for interview list"""
    interviews: List[InterviewResult]
    total: int
    page: int = 1
    page_size: int = 10


class HealthCheckResponse(BaseModel):
    """Health check response"""
    status: str
    version: str
    timestamp: datetime

