"""
Extract basic details from resume using LLM
"""
import re
from utils.llm_call import get_response_from_llm, parse_json_response
from utils.prompts import basic_details


def extract_resume_info_using_llm(resume_content):
    """
    Extract candidate name and resume highlights using LLM.
    
    Args:
        resume_content (str): The text content of the resume
        
    Returns:
        tuple: (name, resume_highlights)
        
    Raises:
        Exception: If LLM call fails or response cannot be parsed
    """
    try:
        # Use LLM to extract resume info
        final_prompt = basic_details.format(resume_content=resume_content)
        llm_response = get_response_from_llm(final_prompt)
        response = parse_json_response(llm_response)
        
        if response is None:
            # Last resort: try to extract fields using regex
            print("Attempting regex-based extraction as fallback...")
            
            # Extract name - simple pattern for single-line strings
            name_match = re.search(r'"name"\s*:\s*"((?:[^"\\]|\\.)*)"', llm_response, re.IGNORECASE)
            
            # Extract highlights - handle multi-line strings
            highlights_pattern = r'"resume_highlights"\s*:\s*"((?:[^"\\]|\\.)*)"'
            highlights_match = re.search(highlights_pattern, llm_response, re.IGNORECASE | re.DOTALL)
            
            # If that doesn't work, try a more lenient approach
            if not highlights_match:
                highlights_pattern2 = r'"resume_highlights"\s*:\s*"([^"]*(?:\\.[^"]*)*)"'
                highlights_match = re.search(highlights_pattern2, llm_response, re.IGNORECASE | re.DOTALL)
            
            if name_match and highlights_match:
                name = name_match.group(1)
                resume_highlights = highlights_match.group(1).replace('\\n', '\n')
                
                if name and resume_highlights:
                    return name, resume_highlights
            
            raise Exception(
                "Failed to extract resume information. "
                "The LLM response could not be parsed. "
                "Please check your API configuration and try again."
            )
        
        if "name" not in response:
            raise Exception(
                "LLM response missing 'name' field. "
                "Please check your API configuration and try again."
            )
        
        if "resume_highlights" not in response:
            raise Exception(
                "LLM response missing 'resume_highlights' field. "
                "Please check your API configuration and try again."
            )
        
        name = response["name"]
        resume_highlights_raw = response.get("resume_highlights", "")
        
        # Handle case where resume_highlights might be an array or string
        if isinstance(resume_highlights_raw, list):
            if len(resume_highlights_raw) > 0:
                if isinstance(resume_highlights_raw[0], dict) and "highlight" in resume_highlights_raw[0]:
                    resume_highlights = "\n\n".join([item.get("highlight", "") for item in resume_highlights_raw if isinstance(item, dict)])
                else:
                    resume_highlights = "\n\n".join([str(item) for item in resume_highlights_raw])
            else:
                resume_highlights = ""
        else:
            resume_highlights = str(resume_highlights_raw)
        
        # Validate that we got actual content
        if not name or not name.strip():
            raise Exception("Could not extract candidate name from resume. Please ensure your resume is readable.")
        
        if not resume_highlights or not resume_highlights.strip():
            raise Exception("Could not extract resume highlights. Please ensure your resume contains sufficient information.")
        
        return name, resume_highlights
    
    except Exception as e:
        # Re-raise with more context if it's already our custom exception
        if "LLM" in str(e) or "API" in str(e) or "extract" in str(e).lower():
            raise
        else:
            raise Exception(f"Failed to extract resume information: {str(e)}")
