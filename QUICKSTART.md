# ⚡ Quick Start Guide - MediPredict AI

## 🚀 Get Running in 5 Minutes

### Step 1: Install Backend Dependencies
```powershell
cd medipredict-ai\backend
pip install fastapi uvicorn pydantic scikit-learn numpy pandas python-multipart
```

### Step 2: Start Backend Server
```powershell
python app.py
```
✅ Backend running at: **http://localhost:8000**

---

### Step 3: Install Frontend Dependencies (New Terminal)
```powershell
cd medipredict-ai\frontend
npm install
```

### Step 4: Start Frontend Server
```powershell
npm run dev
```
✅ Frontend running at: **http://localhost:5173**

---

## 🎉 You're Ready!

Open your browser and go to: **http://localhost:5173**

### Quick Test:
1. Click **"Symptom Analyzer"**
2. Type: `fever, headache, cough`
3. Click **"Analyze Symptoms"**
4. See AI diagnosis!

---

## 🎤 Enable Voice Features

Voice features work automatically in:
- ✅ Chrome
- ✅ Edge
- ✅ Safari (iOS)

Just click the microphone icon and allow permissions!

---

## 🌐 Switch to Hindi

Click the **Globe icon** in the top-right corner to switch between English and Hindi.

---

## 📚 Full Documentation

- **Setup Guide**: See `SETUP.md`
- **Hackathon Pitch**: See `HACKATHON_PITCH.md`
- **API Docs**: http://localhost:8000/docs

---

## ⚠️ Troubleshooting

**Backend won't start?**
```powershell
pip install -r requirements.txt
```

**Frontend won't start?**
```powershell
npm install --force
```

**Voice not working?**
- Use Chrome or Edge
- Allow microphone permissions
- Must use HTTPS in production

---

## 🎯 Ready for Demo!

Your MediPredict AI is now running and ready to demo! 🏥✨
