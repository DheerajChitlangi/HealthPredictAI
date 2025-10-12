# 🚀 MediPredict AI - Setup Guide

## Prerequisites
- **Python 3.9+** installed
- **Node.js 18+** and npm installed
- Modern web browser (Chrome, Firefox, Edge)

## 🔧 Backend Setup

### Step 1: Navigate to Backend Directory
```powershell
cd medipredict-ai\backend
```

### Step 2: Create Virtual Environment (Recommended)
```powershell
python -m venv venv
.\venv\Scripts\Activate
```

### Step 3: Install Dependencies
```powershell
pip install -r requirements.txt
```

### Step 4: Start Backend Server
```powershell
python app.py
```

✅ Backend will run on: **http://localhost:8000**
📚 API Documentation: **http://localhost:8000/docs**

---

## 🎨 Frontend Setup

### Step 1: Navigate to Frontend Directory (New Terminal)
```powershell
cd medipredict-ai\frontend
```

### Step 2: Install Dependencies
```powershell
npm install
```

### Step 3: Start Development Server
```powershell
npm run dev
```

✅ Frontend will run on: **http://localhost:5173**

---

## 🎯 Quick Start (Both Servers)

### Option 1: Manual Start
1. Open **Terminal 1** → Run backend
2. Open **Terminal 2** → Run frontend
3. Open browser → Go to **http://localhost:5173**

### Option 2: Use Start Script
```powershell
cd medipredict-ai
.\start.ps1
```

---

## 🧪 Testing the Application

### 1. Symptom Analyzer
- Click "Symptom Analyzer" tab
- Type symptoms like: "fever, headache, cough"
- Or click "Use Voice" and speak
- Click "Analyze Symptoms"
- View AI-powered diagnosis

### 2. Health Risk Predictor
- Click "Health Risk Predictor" tab
- Fill in your health details (age, weight, height, etc.)
- Click "Predict Risk"
- View diabetes, hypertension, and cardiac risk scores

### 3. Find Doctor
- Click "Find Doctor" tab
- Select a condition and severity
- Click "Consult Doctor"
- View online doctors and nearby clinics

---

## 🌐 Language Support
- Click the **Globe icon** in header to switch between English and Hindi
- Voice input works in both languages
- All UI text and recommendations are bilingual

---

## 🎤 Voice Features
- **Voice Input**: Click microphone icon to speak symptoms
- **Voice Output**: AI responses are read aloud automatically
- Works in both English and Hindi

---

## 📱 Mobile Access
The app is fully responsive and works on:
- Desktop computers
- Tablets
- Smartphones (Android/iOS)

---

## 🔒 Privacy & Security
- All data is processed locally
- No data is stored permanently
- Use for educational purposes only
- Always consult real doctors for medical advice

---

## 🐛 Troubleshooting

### Backend Issues
**Error: Module not found**
```powershell
pip install -r requirements.txt --upgrade
```

**Port 8000 already in use**
```powershell
# Kill process on port 8000
netstat -ano | findstr :8000
taskkill /PID <PID> /F
```

### Frontend Issues
**Error: Cannot find module**
```powershell
rm -rf node_modules
npm install
```

**Port 5173 already in use**
- Edit `vite.config.js` and change port number

### Voice Not Working
- Use Chrome or Edge browser
- Allow microphone permissions
- Check browser console for errors

---

## 📦 Building for Production

### Backend
```powershell
# Backend runs as-is, or deploy to:
# - Heroku
# - AWS EC2
# - Google Cloud Run
```

### Frontend
```powershell
cd frontend
npm run build
# Deploy 'dist' folder to:
# - Vercel
# - Netlify
# - GitHub Pages
```

---

## 🎓 For Hackathon Judges

### Key Features to Demo:
1. ✅ **Bilingual Support** - Switch between English/Hindi
2. ✅ **Voice Input** - Speak symptoms naturally
3. ✅ **AI Diagnosis** - Get instant health insights
4. ✅ **Risk Prediction** - ML-based health risk scores
5. ✅ **Doctor Connect** - Find specialists instantly
6. ✅ **Mobile Friendly** - Works on any device

### Technical Highlights:
- FastAPI backend with ML models
- React frontend with TailwindCSS
- Real-time voice recognition
- Responsive design for rural accessibility
- Scalable architecture

---

## 📞 Support
For issues or questions during hackathon:
- Check API docs: http://localhost:8000/docs
- Review browser console for errors
- Ensure both servers are running

---

## 🎉 Ready to Go!
Your MediPredict AI application is now ready to help millions access healthcare! 🏥
