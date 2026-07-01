@echo off
echo ===================================================
echo Pushing Rudra Emergency Hospital to GitHub...
echo ===================================================

git add .
git commit -m "Fixed Google Map, removed old logos, and resolved CSS IDE errors"

echo Checking remote...
git remote add origin https://github.com/aryanraj271995/rudraemergencyhospital.git 2>nul
git remote set-url origin https://github.com/aryanraj271995/rudraemergencyhospital.git

echo Pushing code to main branch...
git push -u origin main --force

echo.
echo ===================================================
echo Done! If you don't see any red errors above, your code has been pushed!
echo Vercel will now automatically deploy the updates.
echo ===================================================
pause
