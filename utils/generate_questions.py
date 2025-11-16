"""
Generate initial interview questions using LLM
"""
import asyncio
from typing import List, Dict, Any
from utils.llm_call import get_response_from_llm, parse_json_response
from utils.prompts import initial_questions_generation


async def generate_initial_questions(
    resume_highlights: str,
    job_description: str,
    num_questions: int = 5
) -> List[Dict[str, Any]]:
    """
    Generate initial interview questions based on resume and job description
    
    Args:
        resume_highlights: Key highlights from candidate's resume
        job_description: Job description/requirements
        num_questions: Number of questions to generate
        
    Returns:
        List of question dictionaries with question_id, question_text, and hint
        
    Raises:
        Exception: If question generation fails
    """
    try:
        # Format the prompt
        final_prompt = initial_questions_generation.format(
            resume_highlights=resume_highlights,
            job_description=job_description,
            num_questions=num_questions
        )
        
        # Make LLM call in thread pool to avoid blocking
        loop = asyncio.get_event_loop()
        from concurrent.futures import ThreadPoolExecutor
        executor = ThreadPoolExecutor(max_workers=1)
        
        llm_response = await loop.run_in_executor(
            executor, 
            get_response_from_llm, 
            final_prompt
        )
        
        # Parse response with retry logic
        max_retries = 3
        response = None
        
        for attempt in range(max_retries):
            response = parse_json_response(llm_response)
            
            if response and "questions" in response:
                questions = response["questions"]
                
                # Validate questions structure
                if isinstance(questions, list) and len(questions) > 0:
                    # Ensure all questions have required fields
                    validated_questions = []
                    for q in questions:
                        if isinstance(q, dict) and "question_text" in q:
                            validated_questions.append({
                                "question_id": q.get("question_id", len(validated_questions) + 1),
                                "question_text": str(q["question_text"]).strip(),
                                "hint": str(q.get("hint", "")).strip()
                            })
                    
                    if len(validated_questions) >= num_questions:
                        return validated_questions[:num_questions]
                    elif len(validated_questions) > 0:
                        # Return what we have if we got some questions
                        return validated_questions
            
            # If we got here, parsing failed or validation failed
            if attempt < max_retries - 1:
                # Wait before retry (exponential backoff)
                await asyncio.sleep(2 ** attempt)
                # Retry with fresh LLM call
                llm_response = await loop.run_in_executor(
                    executor,
                    get_response_from_llm,
                    final_prompt
                )
        
        # If all retries failed
        raise Exception(
            "Failed to generate valid interview questions. "
            "The LLM response could not be parsed or validated. "
            "Please check your API configuration and try again."
        )
        
    except Exception as e:
        raise Exception(f"Question generation failed: {str(e)}")

