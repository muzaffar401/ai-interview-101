# AI Interview System - FastAPI Backend

This is the FastAPI backend for the AI-powered voice interview system.

## 📁 Project Structure

```
backend/
├── app/
│   ├── api/
│   │   └── v1/
│   │       ├── endpoints/
│   │       │   └── interview.py      # Interview API endpoints
│   │       └── api.py                # API router
│   ├── core/
│   │   └── config.py                 # Configuration settings
│   ├── database/
│   │   └── json_db.py                # JSON file database handler
│   ├── models/
│   │   └── interview.py              # Pydantic models
│   ├── services/
│   │   └── interview_service.py      # Business logic
│   ├── utils/                        # Utility functions
│   └── main.py                       # FastAPI application
├── data/
│   ├── uploads/                      # Uploaded resumes
│   ├── audio/                        # Audio recordings
│   └── interviews_db.json            # JSON database
└── requirements.txt                  # Python dependencies
```

## 🚀 Setup

### Prerequisites

- Python 3.11+
- Virtual environment (recommended)
- API keys:
  - Mistral AI or OpenAI (for LLM)
  - Speechmatics (for transcription)

### Installation

1. **Create virtual environment:**
   ```bash
   python -m venv venv
   ```

2. **Activate virtual environment:**
   
   **Windows:**
   ```powershell
   .\venv\Scripts\Activate.ps1
   ```
   
   **Linux/Mac:**
   ```bash
   source venv/bin/activate
   ```

3. **Install dependencies:**
   ```bash
   cd backend
   pip install -r requirements.txt
   ```

4. **Create `.env` file in project root:**
   ```env
   # LLM Configuration
   MISTRAL_API_KEY=your_mistral_api_key_here
   LLM_MODEL=mistral/mistral-large-latest

   # Speechmatics
   SPEECHMATICS_API_KEY=your_speechmatics_api_key_here
   ```

## ▶️ Running the Backend

### Development Mode

```bash
python -m backend.app.main
```

Or using uvicorn directly:

```bash
uvicorn backend.app.main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at:
- **API:** http://localhost:8000
- **API Docs:** http://localhost:8000/docs
- **Alternative Docs:** http://localhost:8000/redoc

## 📡 API Endpoints

### Health Check

```http
GET /
GET /health
```

### Interview Endpoints

#### 1. Upload Resume
```http
POST /api/v1/interview/upload-resume
Content-Type: multipart/form-data

Parameters:
- file: PDF file (required)
- job_description: string (optional)

Response:
{
  "candidate_id": "uuid",
  "name": "Candidate Name",
  "resume_highlights": "Highlights...",
  "uploaded_at": "2024-01-01T00:00:00"
}
```

#### 2. Get Interview Questions
```http
GET /api/v1/interview/questions/{candidate_id}
Query Parameters:
- job_description: string (optional)

Response:
{
  "candidate_id": "uuid",
  "questions": [
    {
      "question_id": 1,
      "question_text": "Question text...",
      "hint": "Hint text..."
    }
  ],
  "total_questions": 5
}
```

#### 3. Transcribe Audio
```http
POST /api/v1/interview/transcribe-audio
Content-Type: multipart/form-data

Parameters:
- candidate_id: string (required)
- question_id: integer (required)
- audio_file: file (required)

Response:
{
  "candidate_id": "uuid",
  "question_id": 1,
  "transcript": "Transcribed text...",
  "duration": 45.2
}
```

#### 4. Evaluate Answer
```http
POST /api/v1/interview/evaluate-answer
Content-Type: application/json

Body:
{
  "candidate_id": "uuid",
  "question_id": 1,
  "question_text": "Question...",
  "answer_transcript": "Answer...",
  "audio_duration": 45.2
}

Response:
{
  "candidate_id": "uuid",
  "question_id": 1,
  "score": 8.5,
  "feedback": "Detailed feedback...",
  "next_question": {
    "question_id": 2,
    "question_text": "Next question...",
    "hint": "Hint..."
  }
}
```

#### 5. Submit Interview
```http
POST /api/v1/interview/submit-interview
Content-Type: application/json

Body:
{
  "candidate_id": "uuid",
  "name": "Candidate Name",
  "resume_highlights": "Highlights...",
  "job_description": "Job description...",
  "conversations": [
    {
      "question": "Question...",
      "candidate_answer": "Answer...",
      "evaluation": 8.5,
      "feedback": "Feedback..."
    }
  ]
}

Response:
{
  "interview_id": "uuid",
  "candidate_name": "Candidate Name",
  "overall_score": 8.2,
  "total_questions": 5,
  "created_at": "2024-01-01T00:00:00",
  "message": "Interview submitted successfully"
}
```

#### 6. Get Interview Results
```http
GET /api/v1/interview/results/{interview_id}

Response:
{
  "interview_id": "uuid",
  "candidate_id": "uuid",
  "name": "Candidate Name",
  "created_at": "2024-01-01T00:00:00",
  "updated_at": "2024-01-01T00:00:00",
  "job_description": "Job description...",
  "resume_highlights": "Highlights...",
  "conversations": [...],
  "overall_score": 8.2,
  "status": "completed"
}
```

#### 7. Get All Interviews
```http
GET /api/v1/interview/interviews?page=1&page_size=10

Response:
{
  "interviews": [...],
  "total": 50,
  "page": 1,
  "page_size": 10
}
```

## 🗄️ Database

The system uses a JSON file-based database (`data/interviews_db.json`) for simplicity. Structure:

```json
{
  "candidates": {
    "candidate_id": {
      "candidate_id": "uuid",
      "name": "Name",
      "resume_highlights": "Highlights...",
      "created_at": "timestamp",
      "interview_started": false
    }
  },
  "interviews": [
    {
      "interview_id": "uuid",
      "candidate_id": "uuid",
      "name": "Name",
      "conversations": [...],
      "overall_score": 8.2,
      "created_at": "timestamp",
      "updated_at": "timestamp"
    }
  ]
}
```

## 🔧 Configuration

Configuration is managed in `app/core/config.py`. Key settings:

- `API_V1_STR`: API version prefix (default: "/api/v1")
- `BACKEND_CORS_ORIGINS`: Allowed origins for CORS
- `LLM_MODEL`: LLM model to use
- `MAX_QUESTIONS`: Maximum interview questions (default: 5)
- `UPLOAD_DIR`: Directory for uploaded resumes
- `AUDIO_DIR`: Directory for audio recordings

## 🐛 Troubleshooting

### Import Errors

If you get import errors, make sure you're running from the project root:

```bash
# From project root
python -m backend.app.main
```

### API Key Errors

Ensure your `.env` file is in the **project root** (not in backend folder) and contains valid API keys.

### CORS Errors

If frontend can't connect, check `BACKEND_CORS_ORIGINS` in `config.py` includes your frontend URL.

## 📝 Development

### Adding New Endpoints

1. Create endpoint in `app/api/v1/endpoints/`
2. Add router to `app/api/v1/api.py`
3. Define models in `app/models/`
4. Implement logic in `app/services/`

### Testing API

Use the interactive documentation at http://localhost:8000/docs to test endpoints.

## 🚢 Deployment

For production deployment:

1. Use a proper database (PostgreSQL, MySQL, etc.)
2. Set up proper file storage (S3, Azure Storage, etc.)
3. Configure environment variables securely
4. Use HTTPS
5. Set up monitoring and logging
6. Use a production ASGI server (Gunicorn + Uvicorn)

## 📚 Additional Resources

- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [Pydantic Documentation](https://docs.pydantic.dev/)
- [Uvicorn Documentation](https://www.uvicorn.org/)

