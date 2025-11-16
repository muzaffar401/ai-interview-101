"""
LLM call utilities for AI Interview System
"""
import os
import json
import re
from litellm import completion

def get_response_from_llm(prompt, is_feedback_evaluation=False):
    """
    Get response from LLM using LiteLLM
    
    Args:
        prompt: The prompt to send to the LLM
        is_feedback_evaluation: If True, adds system message to ensure isolated evaluation
        
    Returns:
        str: The response text from the LLM
        
    Raises:
        Exception: If API call fails
    """
    try:
        model = os.getenv("LLM_MODEL", "mistral/mistral-large-latest")
        
        # Build messages array
        messages = []
        
        # Add system message for feedback evaluation to ensure isolation
        if is_feedback_evaluation:
            system_message = """You are an isolated evaluation system. Each request you receive is completely independent. 
You have NO memory of previous requests, previous questions, previous answers, or any conversation history.
You MUST evaluate ONLY the single question and answer pair provided in the current request.
DO NOT reference, compare, or mention anything from previous interactions because you have NO access to them.
Treat each evaluation as if it is the first and only evaluation you have ever performed."""
            messages.append({"role": "system", "content": system_message})
        
        # Add user prompt
        messages.append({"role": "user", "content": prompt})
        
        response = completion(
            model=model,
            messages=messages,
            temperature=0.7,
        )
        
        if response and response.choices and len(response.choices) > 0:
            return response.choices[0].message.content
        else:
            raise Exception("Empty response from LLM")
            
    except Exception as e:
        error_msg = str(e)
        if "api_key" in error_msg.lower() or "authentication" in error_msg.lower():
            raise Exception(
                f"API Key Error: {error_msg}\n"
                "Please check your .env file and ensure your API key is set correctly.\n"
                "For Mistral: Set MISTRAL_API_KEY\n"
                "For OpenAI: Set OPENAI_API_KEY"
            )
        else:
            raise Exception(f"LLM API call failed: {error_msg}")


def fix_unquoted_strings_multiline(json_str):
    """Fix unquoted string values that may span multiple lines"""
    lines = json_str.split('\n')
    fixed_lines = []
    i = 0
    while i < len(lines):
        line = lines[i]
        colon_match = re.search(r'^(\s*)"(\w+)"\s*:\s*(.+)$', line)
        if colon_match:
            indent = colon_match.group(1)
            key = colon_match.group(2)
            value_start = colon_match.group(3).strip()
            if (value_start and 
                not value_start.startswith('"') and 
                not value_start.startswith('{') and 
                not value_start.startswith('[') and
                not re.match(r'^-?\d', value_start) and
                value_start.lower() not in ['true', 'false', 'null']):
                
                value_lines = [value_start]
                j = i + 1
                while j < len(lines):
                    next_line = lines[j].strip()
                    if (next_line.startswith('"') and ':' in next_line) or \
                       (next_line == '}' or next_line == '},' or next_line.endswith('},')):
                        break
                    value_lines.append(lines[j])
                    j += 1
                
                full_value = '\n'.join(value_lines).strip()
                if full_value.endswith(','):
                    full_value = full_value[:-1].strip()
                
                escaped = full_value.replace('\\', '\\\\').replace('"', '\\"').replace('\n', '\\n').replace('\r', '\\r')
                fixed_line = f'{indent}"{key}": "{escaped}"'
                fixed_lines.append(fixed_line)
                i = j
            else:
                fixed_lines.append(line)
                i += 1
        else:
            fixed_lines.append(line)
            i += 1
    return '\n'.join(fixed_lines)


def parse_json_response(response):
    """
    Parse the JSON response from LLM, handling various formats and control characters.
    
    Args:
        response (str): The response string from LLM
        
    Returns:
        dict: Parsed JSON object, or None if parsing fails
    """
    if not response:
        return None
    
    original_response = response
    
    try:
        # Remove markdown code blocks if present
        response = response.strip()
        
        # Try to extract JSON from markdown code blocks
        json_match = re.search(r'```(?:json)?\s*(\{.*?\})\s*```', response, re.DOTALL)
        if json_match:
            response = json_match.group(1)
        else:
            # Try to find JSON object in the response (match from first { to last })
            json_match = re.search(r'\{.*\}', response, re.DOTALL)
            if json_match:
                response = json_match.group(0)
        
        # Clean up the response
        response = response.strip()
        if response.startswith("```json"):
            response = response[7:]
        if response.startswith("```"):
            response = response[3:]
        if response.endswith("```"):
            response = response[:-3]
        response = response.strip()
        
        # First attempt: parse as-is
        try:
            return json.loads(response)
        except json.JSONDecodeError:
            pass
        
        # Second attempt: clean string values
        try:
            # Remove control characters from string values
            cleaned = re.sub(r'[\x00-\x1f\x7f-\x9f]', '', response)
            return json.loads(cleaned)
        except json.JSONDecodeError:
            pass
        
        # Third attempt: fix unquoted strings (including multi-line)
        try:
            fixed = fix_unquoted_strings_multiline(response)
            return json.loads(fixed)
        except json.JSONDecodeError:
            pass
        
        # Fourth attempt: aggressive cleaning
        try:
            # Remove all control characters
            cleaned = ''.join(char for char in response if ord(char) >= 32 or char in '\n\r\t')
            # Try to fix common issues
            cleaned = re.sub(r',\s*}', '}', cleaned)  # Remove trailing commas
            cleaned = re.sub(r',\s*]', ']', cleaned)  # Remove trailing commas in arrays
            return json.loads(cleaned)
        except json.JSONDecodeError:
            pass
        
        # Fifth attempt: regex-based extraction for specific fields
        try:
            result = {}
            # Extract "feedback" field with regex (handles multi-line)
            feedback_match = re.search(r'"feedback"\s*:\s*"((?:[^"\\]|\\.|\\n)*)"', response, re.DOTALL)
            if feedback_match:
                result["feedback"] = feedback_match.group(1).replace('\\n', '\n').replace('\\"', '"')
            
            # Extract "score" field
            score_match = re.search(r'"score"\s*:\s*(\d+\.?\d*)', response)
            if score_match:
                result["score"] = float(score_match.group(1))
            
            # Extract "name" field
            name_match = re.search(r'"name"\s*:\s*"((?:[^"\\]|\\.)*)"', response)
            if name_match:
                result["name"] = name_match.group(1)
            
            # Extract "resume_highlights" field (handles multi-line)
            highlights_match = re.search(r'"resume_highlights"\s*:\s*"((?:[^"\\]|\\.|\\n)*)"', response, re.DOTALL)
            if highlights_match:
                result["resume_highlights"] = highlights_match.group(1).replace('\\n', '\n').replace('\\"', '"')
            
            # Extract "next_question" field
            next_q_match = re.search(r'"next_question"\s*:\s*"((?:[^"\\]|\\.)*)"', response)
            if next_q_match:
                result["next_question"] = next_q_match.group(1)
            
            # Extract "questions" array
            questions_match = re.search(r'"questions"\s*:\s*\[(.*?)\]', response, re.DOTALL)
            if questions_match:
                # Try to parse questions array
                questions_str = questions_match.group(1)
                # Simple extraction for question objects
                question_objects = re.findall(r'\{[^}]*"question_text"[^}]*\}', questions_str, re.DOTALL)
                questions = []
                for q_obj in question_objects:
                    q_id_match = re.search(r'"question_id"\s*:\s*(\d+)', q_obj)
                    q_text_match = re.search(r'"question_text"\s*:\s*"((?:[^"\\]|\\.)*)"', q_obj)
                    hint_match = re.search(r'"hint"\s*:\s*"((?:[^"\\]|\\.)*)"', q_obj)
                    if q_id_match and q_text_match:
                        questions.append({
                            "question_id": int(q_id_match.group(1)),
                            "question_text": q_text_match.group(1),
                            "hint": hint_match.group(1) if hint_match else ""
                        })
                if questions:
                    result["questions"] = questions
            
            if result:
                return result
        except Exception:
            pass
        
        # If all attempts fail, return None
        print(f"Failed to parse JSON response. Original response: {original_response[:200]}...")
        return None
        
    except Exception as e:
        print(f"Error parsing JSON: {str(e)}")
        return None
