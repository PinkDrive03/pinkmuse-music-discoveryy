@echo off
cd /d "%~dp0"
echo Installing/Checking dependencies...
python -m pip install -r backend_python\requirements.txt
echo.
echo Starting backend at http://localhost:5000
python backend_python\src\app.py
echo.
echo Backend stopped. Check error above.
pause
