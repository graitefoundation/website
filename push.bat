@echo off
title Deploy graite.org to GitHub / Cloudflare Pages
cd /d C:\Apps\www-graite

echo ========================================
echo   Checking changes in C:\Apps\www-graite
echo ========================================
git status -s

git diff --quiet && git diff --cached --quiet && (
    for /f "delims=" %%i in ('git ls-files --others --exclude-standard') do set "has_untracked=1"
    if not defined has_untracked (
        echo.
        echo No changes detected. Nothing to push.
        pause
        exit /b
    )
)

echo.
set /p "msg=Enter commit message (or press Enter for default): "
if "%msg%"=="" set "msg=Update website %date% %time%"

echo.
echo Adding all files...
git add .

echo Committing changes...
git commit -m "%msg%"

echo Pushing to GitHub...
git push

echo.
echo ========================================
echo   Done! Live update in ~15-30 seconds
echo   at https://graite.org
echo ========================================
pause
