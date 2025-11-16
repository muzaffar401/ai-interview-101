"""
JSON file-based database handler
"""
import json
import os
from datetime import datetime
from typing import List, Optional, Dict, Any
from pathlib import Path
import uuid


class JSONDatabase:
    """Simple JSON file database for storing interview data"""
    
    def __init__(self, db_file: str = "backend/data/interviews_db.json"):
        self.db_file = db_file
        self._ensure_db_exists()
    
    def _ensure_db_exists(self):
        """Create database file if it doesn't exist"""
        os.makedirs(os.path.dirname(self.db_file), exist_ok=True)
        if not os.path.exists(self.db_file):
            self._write_db({"interviews": [], "candidates": {}})
    
    def _read_db(self) -> Dict[str, Any]:
        """Read database from file"""
        try:
            with open(self.db_file, 'r', encoding='utf-8') as f:
                return json.load(f)
        except (FileNotFoundError, json.JSONDecodeError):
            return {"interviews": [], "candidates": {}}
    
    def _write_db(self, data: Dict[str, Any]):
        """Write database to file"""
        with open(self.db_file, 'w', encoding='utf-8') as f:
            json.dump(data, f, indent=2, ensure_ascii=False)
    
    def create_candidate(self, name: str, resume_highlights: str, job_description: str = "") -> str:
        """Create a new candidate entry"""
        db = self._read_db()
        candidate_id = str(uuid.uuid4())
        
        db["candidates"][candidate_id] = {
            "candidate_id": candidate_id,
            "name": name,
            "resume_highlights": resume_highlights,
            "job_description": job_description,
            "created_at": datetime.now().isoformat(),
            "interview_started": False
        }
        
        self._write_db(db)
        return candidate_id
    
    def get_candidate(self, candidate_id: str) -> Optional[Dict[str, Any]]:
        """Get candidate by ID"""
        db = self._read_db()
        return db["candidates"].get(candidate_id)
    
    def update_candidate(self, candidate_id: str, data: Dict[str, Any]):
        """Update candidate information"""
        db = self._read_db()
        if candidate_id in db["candidates"]:
            db["candidates"][candidate_id].update(data)
            db["candidates"][candidate_id]["updated_at"] = datetime.now().isoformat()
            self._write_db(db)
    
    def create_interview(self, interview_data: Dict[str, Any]) -> str:
        """Create a new interview record"""
        db = self._read_db()
        interview_id = str(uuid.uuid4())
        
        interview_record = {
            "interview_id": interview_id,
            "created_at": datetime.now().isoformat(),
            "updated_at": datetime.now().isoformat(),
            **interview_data
        }
        
        db["interviews"].append(interview_record)
        self._write_db(db)
        return interview_id
    
    def get_interview(self, interview_id: str) -> Optional[Dict[str, Any]]:
        """Get interview by ID"""
        db = self._read_db()
        for interview in db["interviews"]:
            if interview.get("interview_id") == interview_id:
                return interview
        return None
    
    def get_interviews_by_candidate(self, candidate_id: str) -> List[Dict[str, Any]]:
        """Get all interviews for a candidate"""
        db = self._read_db()
        return [
            interview for interview in db["interviews"]
            if interview.get("candidate_id") == candidate_id
        ]
    
    def get_all_interviews(self, limit: int = 100, offset: int = 0) -> tuple[List[Dict[str, Any]], int]:
        """Get all interviews with pagination"""
        db = self._read_db()
        interviews = db["interviews"]
        total = len(interviews)
        
        # Sort by created_at (newest first)
        interviews.sort(key=lambda x: x.get("created_at", ""), reverse=True)
        
        # Apply pagination
        paginated = interviews[offset:offset + limit]
        
        return paginated, total
    
    def update_interview(self, interview_id: str, data: Dict[str, Any]):
        """Update interview data"""
        db = self._read_db()
        for i, interview in enumerate(db["interviews"]):
            if interview.get("interview_id") == interview_id:
                db["interviews"][i].update(data)
                db["interviews"][i]["updated_at"] = datetime.now().isoformat()
                self._write_db(db)
                return True
        return False
    
    def delete_interview(self, interview_id: str) -> bool:
        """Delete an interview"""
        db = self._read_db()
        initial_length = len(db["interviews"])
        db["interviews"] = [
            interview for interview in db["interviews"]
            if interview.get("interview_id") != interview_id
        ]
        
        if len(db["interviews"]) < initial_length:
            self._write_db(db)
            return True
        return False


# Global database instance
db = JSONDatabase()

