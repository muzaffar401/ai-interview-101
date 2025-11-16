"""
Analyze candidate responses and generate feedback/questions
"""
import asyncio
from typing import Dict, Any, Tuple
from concurrent.futures import ThreadPoolExecutor
from utils.llm_call import get_response_from_llm, parse_json_response
from utils.prompts import next_question_generation, feedback_generation


class InterviewAnalysisError(Exception):
    """Custom exception for interview analysis errors"""
    pass


# Thread pool executor for running synchronous LLM calls
executor = ThreadPoolExecutor(max_workers=2)


async def _make_llm_call_async(prompt: str, is_feedback_evaluation: bool = False) -> Dict[str, Any]:
    """
    Make LLM call asynchronously by running in thread pool
    
    Args:
        prompt: The prompt to send to LLM
        is_feedback_evaluation: If True, ensures isolated evaluation with no conversation history
        
    Returns:
        dict: Parsed JSON response
        
    Raises:
        InterviewAnalysisError: If LLM call fails
    """
    try:
        loop = asyncio.get_event_loop()
        # Run the synchronous LLM call in a thread pool with isolation flag
        response = await loop.run_in_executor(
            executor, 
            get_response_from_llm, 
            prompt,
            is_feedback_evaluation
        )
        parsed = parse_json_response(response)
        
        if parsed is None:
            raise InterviewAnalysisError("Failed to parse LLM response - received None")
        
        return parsed
    except Exception as e:
        if isinstance(e, InterviewAnalysisError):
            raise
        raise InterviewAnalysisError(f"Failed to get LLM response: {str(e)}")


async def get_next_question(
    previous_question: str, 
    candidate_response: str, 
    resume_highlights: str, 
    job_description: str
) -> str:
    """
    Generate next interview question based on previous interaction
    
    Args:
        previous_question: The previous question asked
        candidate_response: Candidate's response to previous question
        resume_highlights: Key highlights from candidate's resume
        job_description: Job description/requirements
        
    Returns:
        str: Next question to ask
        
    Raises:
        InterviewAnalysisError: If question generation fails
    """
    try:
        final_prompt = next_question_generation.format(
            previous_question=previous_question,
            candidate_response=candidate_response,
            resume_highlights=resume_highlights,
            job_description=job_description,
        )
        
        response = await _make_llm_call_async(final_prompt)
        
        if response is None:
            raise InterviewAnalysisError("LLM returned None response")
        
        if "next_question" not in response:
            raise InterviewAnalysisError("Missing 'next_question' in LLM response")
            
        return response["next_question"]
        
    except Exception as e:
        if isinstance(e, InterviewAnalysisError):
            raise
        raise InterviewAnalysisError(f"Question generation failed: {str(e)}")


async def get_feedback_of_candidate_response(
    question: str, 
    candidate_response: str, 
    job_description: str, 
    resume_highlights: str
) -> Dict[str, Any]:
    """
    Generate feedback for candidate's response
    
    Args:
        question: The question that was asked
        candidate_response: Candidate's response
        job_description: Job description/requirements
        resume_highlights: Key highlights from candidate's resume
        
    Returns:
        Dict containing feedback and score
        
    Raises:
        InterviewAnalysisError: If feedback generation fails
    """
    try:
        final_prompt = feedback_generation.format(
            question=question,
            candidate_response=candidate_response,
            job_description=job_description,
            resume_highlights=resume_highlights,
        )
        
        # Pass is_feedback_evaluation=True to ensure complete isolation
        response = await _make_llm_call_async(final_prompt, is_feedback_evaluation=True)
        
        if response is None:
            raise InterviewAnalysisError("LLM returned None response for feedback")
        
        # Validate response structure
        required_fields = ["feedback", "score"]
        missing_fields = [field for field in required_fields if field not in response]
        if missing_fields:
            raise InterviewAnalysisError(f"Missing fields in response: {missing_fields}")
        
        # Validate score is numeric
        try:
            score = float(response["score"])
            if not (0 <= score <= 10):
                print(f"Warning: Score {score} is outside expected range 0-10")
        except (ValueError, TypeError):
            raise InterviewAnalysisError(f"Invalid score format: {response['score']}")
        
        # Validate feedback quality
        feedback_text = str(response.get("feedback", ""))
        if not feedback_text or len(feedback_text.strip()) < 50:
            raise InterviewAnalysisError("Feedback is too short or empty")
        
        # Check for references to previous answers (FORBIDDEN)
        forbidden_phrases = [
            "previous answer", "earlier answer", "last answer", "other answer",
            "previous response", "earlier response", "last response", "other response",
            "previous question", "earlier question", "last question", "other question",
            "conversation so far", "interview so far", "so far", "throughout the interview",
            "in your previous", "in earlier", "compared to your", "as mentioned before",
            "building on", "following up on", "continuing from"
        ]
        feedback_lower = feedback_text.lower()
        found_forbidden = [phrase for phrase in forbidden_phrases if phrase in feedback_lower]
        if found_forbidden:
            raise InterviewAnalysisError(
                f"Feedback incorrectly references previous answers/conversation. "
                f"Found forbidden phrases: {found_forbidden}. "
                f"Feedback must analyze ONLY the current answer in isolation."
            )
        
        # Check for generic phrases that indicate poor feedback
        generic_phrases = ["good job", "well done", "nice answer", "keep it up"]
        if any(phrase in feedback_lower for phrase in generic_phrases) and len(feedback_text) < 100:
            raise InterviewAnalysisError("Feedback appears to be too generic")
        
        return {
            "feedback": feedback_text,
            "score": score
        }
        
    except Exception as e:
        if isinstance(e, InterviewAnalysisError):
            raise
        raise InterviewAnalysisError(f"Feedback generation failed: {str(e)}")


async def analyze_candidate_response_and_generate_new_question(
    question: str, 
    candidate_response: str, 
    resume_highlights: str, 
    job_description: str,
    timeout: float = 30.0
) -> Tuple[str, Dict[str, Any]]:
    """
    Analyze candidate response and generate next question concurrently
    
    This function ensures feedback is generated FIRST, then next question.
    This ensures proper analysis before proceeding.
    
    Args:
        question: The question that was asked
        candidate_response: Candidate's response
        resume_highlights: Key highlights from candidate's resume
        job_description: Job description/requirements
        timeout: Maximum time to wait for both operations
        
    Returns:
        Tuple of (next_question, feedback_dict)
        
    Raises:
        InterviewAnalysisError: If analysis fails
        asyncio.TimeoutError: If operations exceed timeout
    """
    try:
        # Generate feedback FIRST, then next question
        # This ensures proper analysis before moving forward
        feedback_task = get_feedback_of_candidate_response(
            question,
            candidate_response,
            job_description,
            resume_highlights
        )
        
        next_question_task = get_next_question(
            question,
            candidate_response,
            resume_highlights,
            job_description
        )
        
        # Wait for both with timeout
        feedback, next_question = await asyncio.wait_for(
            asyncio.gather(feedback_task, next_question_task),
            timeout=timeout
        )
        return next_question, feedback
    except asyncio.TimeoutError:
        raise InterviewAnalysisError("Analysis timed out - please try again")
    except Exception as e:
        if isinstance(e, InterviewAnalysisError):
            raise
        raise InterviewAnalysisError(f"Response analysis failed: {str(e)}")
