# ⚡ Quick Start Guide

## 🚀 Fastest Way to Get Started

### 1. Install Dependencies (One Command)
```bash
pip install -r requirements.txt
```

### 2. Create `.env` File
Create a file named `.env` in the project root with:
```env
MISTRAL_API_KEY=your_key_here
SPEECHMATICS_API_KEY=your_key_here
LLM_MODEL=mistral/mistral-large-latest
```

### 3. Run the App
```bash
streamlit run app.py
```

That's it! 🎉

---

## 📝 Detailed Steps

### Windows Setup (PowerShell)

```powershell
# 1. Create virtual environment
python -m venv venv

# 2. Activate virtual environment
.\venv\Scripts\Activate.ps1

# 3. Install dependencies
pip install -r requirements.txt

# 4. Create .env file (use notepad or your editor)
notepad .env
# Then paste your API keys

# 5. Run the application
streamlit run app.py
```

### Linux/Mac Setup

```bash
# 1. Create virtual environment
python3 -m venv venv

# 2. Activate virtual environment
source venv/bin/activate

# 3. Install dependencies
pip install -r requirements.txt

# 4. Create .env file
nano .env
# Then paste your API keys (Ctrl+X to save)

# 5. Run the application
streamlit run app.py
```

---

## 🔑 Getting API Keys

### Mistral AI (LLM)
1. Go to https://mistral.ai/
2. Sign up for an account
3. Navigate to API section
4. Generate an API key
5. Copy to `.env` as `MISTRAL_API_KEY`

### Speechmatics (Transcription)
1. Go to https://www.speechmatics.com/
2. Sign up for an account
3. Get your API key from dashboard
4. Copy to `.env` as `SPEECHMATICS_API_KEY`

---

## 🎯 Two Ways to Use

### Web Interface (Recommended)
```bash
streamlit run app.py
```
- Open browser to http://localhost:8501
- Upload resume, paste job description
- Click "Start Interview"
- Record answers using browser

### Command Line
```bash
python main.py
```
- Requires `inputs/resume.pdf` and `inputs/job_description.txt`
- AI speaks questions
- Press Enter to start/stop recording

---

## ⚠️ Common Issues

**"Module not found"**
→ Activate virtual environment: `.\venv\Scripts\Activate.ps1` (Windows) or `source venv/bin/activate` (Linux/Mac)

**"API key not found"**
→ Check `.env` file exists and has correct variable names

**"Port 8501 already in use"**
→ Use different port: `streamlit run app.py --server.port 8502`

**Audio not working (CLI)**
→ Install PortAudio: `pip install pipwin && pipwin install pyaudio`

---

## 📚 Full Documentation

See `SETUP_GUIDE.md` for complete setup instructions and troubleshooting.

