/**
 * Interview service - connects to FastAPI backend
 */

import BaseApiClient from '../base';

export interface ResumeUploadResponse {
  candidate_id: string;
  name: string;
  resume_highlights: string;
  uploaded_at: string;
}

export interface InterviewQuestion {
  question_id: number;
  question_text: string;
  hint?: string;
}

export interface QuestionResponse {
  candidate_id: string;
  questions: InterviewQuestion[];
  total_questions: number;
}

export interface TranscriptionResponse {
  candidate_id: string;
  question_id: number;
  transcript: string;
  duration: number;
}

export interface AnswerEvaluationRequest {
  candidate_id: string;
  question_id: number;
  question_text: string;
  answer_transcript: string;
  audio_duration: number;
}

export interface AnswerEvaluationResponse {
  candidate_id: string;
  question_id: number;
  score: number;
  feedback: string;
  next_question?: InterviewQuestion;
}

export interface ConversationEntry {
  question: string;
  candidate_answer: string;
  evaluation: number;
  feedback: string;
}

export interface InterviewSubmissionRequest {
  candidate_id: string;
  name: string;
  resume_highlights: string;
  job_description?: string;
  conversations: ConversationEntry[];
}

export interface InterviewSubmissionResponse {
  interview_id: string;
  candidate_name: string;
  overall_score: number;
  total_questions: number;
  created_at: string;
  message: string;
}

export interface InterviewResult {
  interview_id: string;
  candidate_id: string;
  name: string;
  created_at: string;
  updated_at: string;
  job_description?: string;
  resume_highlights: string;
  conversations: ConversationEntry[];
  overall_score: number;
  status: string;
}

class InterviewService extends BaseApiClient {
  /**
   * Upload resume and extract candidate information
   */
  async uploadResume(
    file: File,
    jobDescription?: string
  ): Promise<ResumeUploadResponse> {
    const formData = new FormData();
    formData.append('file', file);
    if (jobDescription) {
      formData.append('job_description', jobDescription);
    }

    const response = await fetch(`${this.baseUrl}/api/v1/interview/upload-resume`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Failed to upload resume');
    }

    return response.json();
  }

  /**
   * Get interview questions for a candidate
   */
  async getInterviewQuestions(
    candidateId: string,
    jobDescription?: string,
    maxQuestions: number = 5
  ): Promise<QuestionResponse> {
    const params = new URLSearchParams();
    if (jobDescription) {
      params.append('job_description', jobDescription);
    }
    params.append('max_questions', maxQuestions.toString());

    const queryString = params.toString();
    const endpoint = `/api/v1/interview/questions/${candidateId}${
      queryString ? `?${queryString}` : ''
    }`;

    return this.request<QuestionResponse>(endpoint);
  }

  /**
   * Transcribe audio file
   */
  async transcribeAudio(
    candidateId: string,
    questionId: number,
    audioBlob: Blob
  ): Promise<TranscriptionResponse> {
    const formData = new FormData();
    formData.append('candidate_id', candidateId);
    formData.append('question_id', questionId.toString());
    formData.append('audio_file', audioBlob, `audio_q${questionId}.wav`);

    const response = await fetch(`${this.baseUrl}/api/v1/interview/transcribe-audio`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Failed to transcribe audio');
    }

    return response.json();
  }

  /**
   * Evaluate candidate's answer
   */
  async evaluateAnswer(
    request: AnswerEvaluationRequest
  ): Promise<AnswerEvaluationResponse> {
    return this.request<AnswerEvaluationResponse>(
      '/api/v1/interview/evaluate-answer',
      {
        method: 'POST',
        body: JSON.stringify(request),
      }
    );
  }

  /**
   * Submit completed interview
   */
  async submitInterview(
    request: InterviewSubmissionRequest
  ): Promise<InterviewSubmissionResponse> {
    return this.request<InterviewSubmissionResponse>(
      '/api/v1/interview/submit-interview',
      {
        method: 'POST',
        body: JSON.stringify(request),
      }
    );
  }

  /**
   * Get interview results by ID
   */
  async getInterviewResults(interviewId: string): Promise<InterviewResult> {
    return this.request<InterviewResult>(
      `/api/v1/interview/results/${interviewId}`
    );
  }

  /**
   * Get all interviews with pagination
   */
  async getAllInterviews(
    page: number = 1,
    pageSize: number = 10
  ): Promise<{
    interviews: InterviewResult[];
    total: number;
    page: number;
    page_size: number;
  }> {
    return this.request(
      `/api/v1/interview/interviews?page=${page}&page_size=${pageSize}`
    );
  }
}

// Export singleton instance
export const interviewService = new InterviewService();
