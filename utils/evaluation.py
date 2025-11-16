"""
Evaluation utilities for calculating interview scores
"""

def get_overall_evaluation_score(conversations):
    """
    Calculate overall evaluation score from conversations
    
    Args:
        conversations: List of conversation dictionaries with Evaluation scores
        
    Returns:
        float: Average score across all conversations
    """
    if not conversations:
        return 0
    
    total_score = 0
    count = 0
    
    for conversation in conversations:
        # Handle both "Evaluation" (capitalized) and "evaluation" (lowercase) keys
        score = conversation.get("Evaluation") or conversation.get("evaluation", 0)
        
        # Ensure score is numeric
        try:
            score = float(score)
            total_score += score
            count += 1
        except (ValueError, TypeError):
            # Skip invalid scores
            continue
    
    if count == 0:
        return 0
    
    return total_score / count
