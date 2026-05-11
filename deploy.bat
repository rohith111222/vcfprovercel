@echo off
setlocal enabledelayedexpansion
echo ================================================
echo   VCF Pro - Vercel Deploy
echo ================================================
echo.

node -v >nul 2>&1
if %errorlevel% neq 0 (
  echo ERROR: Node.js not installed.
  echo Download from https://nodejs.org then re-run this script.
  pause & exit /b 1
)

echo [1/4] Installing project dependencies...
call npm install
if %errorlevel% neq 0 ( echo. & echo FAILED: npm install & pause & exit /b 1 )

echo.
echo [2/4] Installing Vercel CLI...
call npm install -g vercel
if %errorlevel% neq 0 ( echo. & echo FAILED: vercel install & pause & exit /b 1 )

echo.
echo [3/4] Logging into Vercel (browser will open)...
call vercel login
if %errorlevel% neq 0 ( echo. & echo FAILED: vercel login & pause & exit /b 1 )

echo.
echo [4/4] Deploying to Vercel (production)...
call vercel --prod
if %errorlevel% neq 0 (
  echo.
  echo ================================================
  echo   BUILD FAILED - check the errors above
  echo ================================================
  pause & exit /b 1
)

echo.
echo ================================================
echo   SUCCESS - Your site is live on Vercel!
echo ================================================
pause
