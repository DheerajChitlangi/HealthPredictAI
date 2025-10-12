# MediPredict AI - Start Script
Write-Host "🏥 Starting MediPredict AI..." -ForegroundColor Green

# Start Backend
Write-Host "`n📡 Starting Backend Server..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd backend; python app.py"

# Wait for backend to start
Start-Sleep -Seconds 3

# Start Frontend
Write-Host "🎨 Starting Frontend Server..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd frontend; npm run dev"

Write-Host "`n✅ Both servers are starting!" -ForegroundColor Green
Write-Host "📍 Frontend: http://localhost:5173" -ForegroundColor Yellow
Write-Host "📍 Backend: http://localhost:8000" -ForegroundColor Yellow
Write-Host "📚 API Docs: http://localhost:8000/docs" -ForegroundColor Yellow
Write-Host "`nPress Ctrl+C in each terminal to stop servers" -ForegroundColor Gray
