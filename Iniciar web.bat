@echo off
setlocal

where node >nul 2>nul
if errorlevel 1 (
  echo No se encontro Node.js. Instala Node.js y vuelve a intentarlo.
  pause
  exit /b 1
)

cd /d "%~dp0"
start "Taller Inventario - API" cmd /k "cd /d ""%~dp0backend"" && node src\server.js"
start "Taller Inventario - Web" cmd /k "cd /d ""%~dp0frontend"" && npm run dev -- --host 0.0.0.0"

timeout /t 4 /nobreak >nul
start "" "http://localhost:5173"

endlocal
