# 🚀 AI Interview System - Complete Setup Guide

This guide will help you set up and run the AI Interview System completely.

## 📋 Prerequisites

Before you begin, ensure you have:

1. **Python 3.11 or higher** installed
   - Check version: `python --version` or `python3 --version`
   - Download from: https://www.python.org/downloads/

2. **API Keys** (Required):
   - **LLM API Key**: For AI question generation and analysis
     - Supported providers: Mistral AI, OpenAI, Anthropic, etc. (via LiteLLM)
     - Get Mistral AI key: https://mistral.ai/
     - Get OpenAI key: https://platform.openai.com/
     - See LiteLLM docs: https://docs.litellm.ai/docs/providers
   
   - **Speechmatics API Key**: For speech-to-text transcription
     - Get key: https://www.speechmatics.com/
     - Sign up for free trial or paid account

3. **Microphone**: For recording interview answers (for CLI version)

4. **Chrome Browser**: Recommended for Streamlit web app (audio recording works best in Chrome)

---

## 🔧 Step-by-Step Setup

### Step 1: Clone/Download the Project

If you haven't already, navigate to your project directory:
```bash
cd C:\Users\LENOVO\AI-Interview-System
```

### Step 2: Create a Virtual Environment

**Windows (PowerShell):**
```powershell
python -m venv venv
```

**Windows (Command Prompt):**
```cmd
python -m venv venv
```

**Activate the virtual environment:**

**Windows (PowerShell):**
```powershell
.\venv\Scripts\Activate.ps1
```

**Windows (Command Prompt):**
```cmd
venv\Scripts\activate.bat
```

If you get an execution policy error in PowerShell, run:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### Step 3: Install Dependencies

You have two options:

**Option A: Using pip with requirements.txt (Recommended)**
```bash

```

**Option B: Using uv (if you have it installed)**
```bash
uv pip install --requirement pyproject.toml
```
pip install -r requirements.txt
**Note:** On Windows, you may need to install `portaudio` for audio recording. If you encounter issues with `sounddevice`, try:
```bash
pip install pipwin
pipwin install pyaudio
```

### Step 4: Create Environment Variables File

Create a `.env` file in the project root directory with your API keys:

```env
# LLM Configuration
# For Mistral AI (default)
MISTRAL_API_KEY=your_mistral_api_key_here

# OR for OpenAI
# OPENAI_API_KEY=your_openai_api_key_here

# LLM Model (optional, defaults to mistral/mistral-large-latest)
# For OpenAI, use: gpt-4 or gpt-3.5-turbo
# For Mistral, use: mistral/mistral-large-latest
LLM_MODEL=mistral/mistral-large-latest

# Speechmatics API Key (Required for transcription)
SPEECHMATICS_API_KEY=your_speechmatics_api_key_here
```

**Important Notes:**
- Replace `your_mistral_api_key_here` with your actual Mistral API key
- Replace `your_speechmatics_api_key_here` with your actual Speechmatics API key
- If using a different LLM provider (e.g., OpenAI), change the API key variable name accordingly
- See LiteLLM documentation for provider-specific environment variable names

### Step 5: Create Required Directories

The application will create these automatically, but you can create them manually:

```bash
# For CLI version (main.py)
mkdir inputs
mkdir audio
mkdir outputs

# For Streamlit version (app.py)
mkdir audio
mkdir outputs
```

**For CLI version only:** Place your files:
- `inputs/resume.pdf` - Your resume in PDF format
- `inputs/job_description.txt` - The job description as a text file

---

## 🎯 Running the Application

You have **two ways** to run the application:

### Option 1: Streamlit Web Application (Recommended) 🌐

This provides a user-friendly web interface with chat UI.

```bash
streamlit run app.py
```

The application will:
- Open automatically in your default browser
- Or navigate to: `http://localhost:8501`

**Features:**
- Upload resume via web interface
- Paste job description in text area
- Record answers using browser's audio recorder
- View real-time chat interface
- See results and feedback immediately

**Important:** Use **Chrome browser** for best audio recording experience.

### Option 2: Command-Line Interface (CLI) 💻

For a terminal-based interview experience:

```bash
python main.py
```

**Before running:**
- Ensure `inputs/resume.pdf` exists
- Ensure `inputs/job_description.txt` exists

**How it works:**
- The AI will speak questions (text-to-speech)
- You record answers by pressing Enter to start/stop recording
- Interview progresses automatically
- Results saved to `outputs/` directory

---

## 🐳 Running with Docker (Alternative)

If you prefer Docker:

### Build the Docker image:
```bash
make build
```

Or manually:
```bash
docker build -t ai-interview:main-latest .
```

### Run the Docker container:
```bash
make run
```

Or manually:
```bash
docker run --env-file .env -p 8501:8501 ai-interview:main-latest
```

**Note:** Ensure your `.env` file exists before running.

---

## 📁 Project Structure

```
AI-Interview-System/
├── app.py                 # Streamlit web application
├── main.py                # CLI application
├── schema.json            # JSON schema for interview data
├── requirements.txt       # Python dependencies
├── pyproject.toml         # Project configuration
├── Dockerfile             # Docker configuration
├── Makefile               # Docker commands
├── .env                   # Environment variables (create this)
├── utils/                 # Utility modules
│   ├── __init__.py
│   ├── analyze_candidate.py
│   ├── basic_details.py
│   ├── evaluation.py
│   ├── llm_call.py
│   ├── load_content.py
│   ├── prompts.py
│   ├── record_utils.py
│   ├── save_interview_data.py
│   ├── text_to_speech.py
│   └── transcript_audio.py
├── inputs/                # Input files (for CLI)
│   ├── resume.pdf
│   └── job_description.txt
├── audio/                 # Recorded audio files
└── outputs/               # Interview results (JSON files)
```

---

## 🔍 Troubleshooting

### Issue: "No module named 'xxx'"
**Solution:** Make sure your virtual environment is activated and all dependencies are installed:
```bash
pip install -r requirements.txt
```

### Issue: "API key not found" or "Transcription failed"
**Solution:** 
- Check that your `.env` file exists in the project root
- Verify API keys are correct (no extra spaces)
- Ensure variable names match (e.g., `MISTRAL_API_KEY` vs `OPENAI_API_KEY`)

### Issue: Audio recording not working (CLI)
**Solution:**
- On Windows, install PortAudio: `pip install pipwin && pipwin install pyaudio`
- Check microphone permissions
- Ensure microphone is connected and working

### Issue: Audio recording not working (Streamlit)
**Solution:**
- Use Chrome browser (best compatibility)
- Allow microphone permissions when prompted
- Check browser console for errors

### Issue: "File not found" errors
**Solution:**
- For CLI: Ensure `inputs/resume.pdf` and `inputs/job_description.txt` exist
- Create directories manually if needed: `mkdir inputs audio outputs`

### Issue: Port already in use (Streamlit)
**Solution:**
- Change port: `streamlit run app.py --server.port 8502`
- Or stop the process using port 8501

### Issue: Docker build fails
**Solution:**
- Ensure Docker is installed and running
- Check that `.env` file exists (Dockerfile expects it)
- Try building without copying .env: Modify Dockerfile temporarily

---

## 🎓 Usage Tips

1. **For Best Results:**
   - Speak clearly when recording answers
   - Provide detailed, specific responses
   - Take your time - there's no rush
   - Review feedback to improve

2. **Resume Format:**
   - Use PDF format
   - Ensure text is extractable (not just images)
   - Include clear sections (Education, Experience, Skills)

3. **Job Description:**
   - Paste the full job description
   - Include requirements and responsibilities
   - More detail = better questions

4. **Interview Settings:**
   - Adjust number of questions (1-10)
   - Choose AI voice (Alex, Aria, Natasha, Sonia)
   - Default is 5 questions

---

## 📊 Output Files

After completing an interview, you'll find:

- **JSON file** in `outputs/` directory:
  - Format: `{candidate_name}_interview_data.json`
  - Contains: All questions, answers, scores, feedback, and overall evaluation

- **Audio files** in `audio/{candidate_name}/` directory:
  - Format: `{candidate_name}_{question_number}.wav`
  - One file per question answered

---

## 🔄 Next Steps

1. **Test the Setup:**
   - Run `streamlit run app.py`
   - Upload a sample resume
   - Try a short interview (1-2 questions)

2. **Customize:**
   - Adjust `MAX_QUESTIONS` in `app.py` or `main.py`
   - Modify prompts in `utils/prompts.py`
   - Change LLM model in `.env`

3. **Deploy:**
   - Use Streamlit Cloud for web deployment
   - Or deploy Docker container to cloud service
   - Ensure API keys are securely stored

---

## 📚 Additional Resources

- **LiteLLM Documentation:** https://docs.litellm.ai/
- **Speechmatics Docs:** https://docs.speechmatics.com/
- **Streamlit Docs:** https://docs.streamlit.io/
- **Mistral AI:** https://mistral.ai/
- **OpenAI:** https://platform.openai.com/

---

## ✅ Quick Start Checklist

- [ ] Python 3.11+ installed
- [ ] Virtual environment created and activated
- [ ] Dependencies installed (`pip install -r requirements.txt`)
- [ ] `.env` file created with API keys
- [ ] Required directories created (or will be auto-created)
- [ ] For CLI: Resume and job description files ready
- [ ] Test run: `streamlit run app.py`

---

**Need Help?** Check the troubleshooting section or review the code comments in the project files.

**Happy Interviewing! 🎉**

