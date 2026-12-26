@echo off
rem Deletes the unused login, signup, profile, cart and payment files.
rem Nothing on the site uses them any more.
cd /d "%~dp0"
if not exist "frontend\src\App.js" (
  echo Keep this file in the JayTraders folder and run it again.
  pause
  exit /b 1
)
if exist "frontend\src\login.js" del "frontend\src\login.js"
if exist "frontend\src\signup.js" del "frontend\src\signup.js"
if exist "frontend\src\components\EmailVerification.js" del "frontend\src\components\EmailVerification.js"
if exist "frontend\src\components\LandingPage.js" del "frontend\src\components\LandingPage.js"
if exist "frontend\src\components\Payment.js" del "frontend\src\components\Payment.js"
if exist "frontend\src\components\Profile.js" del "frontend\src\components\Profile.js"
if exist "frontend\src\components\PipeSizeFinder.js" del "frontend\src\components\PipeSizeFinder.js"
if exist "frontend\src\config\pipeSizes.js" del "frontend\src\config\pipeSizes.js"
if exist "frontend\src\context\AuthContext.js" del "frontend\src\context\AuthContext.js"
if exist "frontend\src\context\CartContext.js" del "frontend\src\context\CartContext.js"
if exist "frontend\src\server\index.js" del "frontend\src\server\index.js"
if exist "frontend\src\server\routes\payment.js" del "frontend\src\server\routes\payment.js"
if exist "frontend\src\pages\auth\AuthContext.js" del "frontend\src\pages\auth\AuthContext.js"
if exist "frontend\src\pages\auth\EmailVerification.js" del "frontend\src\pages\auth\EmailVerification.js"
if exist "frontend\src\pages\auth\LandingPage.js" del "frontend\src\pages\auth\LandingPage.js"
if exist "frontend\src\pages\auth\Login.js" del "frontend\src\pages\auth\Login.js"
if exist "frontend\src\pages\auth\Profile.js" del "frontend\src\pages\auth\Profile.js"
if exist "frontend\src\pages\auth\Signup.js" del "frontend\src\pages\auth\Signup.js"
if exist "backend\routes\auth.js" del "backend\routes\auth.js"
if exist "backend\routes\payment.js" del "backend\routes\payment.js"
if exist "backend\middleware\auth.js" del "backend\middleware\auth.js"
if exist "backend\models\User.js" del "backend\models\User.js"
if exist "backend\src\routes\auth.js" del "backend\src\routes\auth.js"
if exist "backend\src\middleware\auth.js" del "backend\src\middleware\auth.js"
if exist "backend\src\models\User.js" del "backend\src\models\User.js"
rem rd without /s only removes folders that are empty
rd "frontend\src\pages\auth" 2>nul
rd "frontend\src\server\routes" 2>nul
rd "frontend\src\server" 2>nul
rd "frontend\src\context" 2>nul
rd "backend\middleware" 2>nul
rd "backend\src\middleware" 2>nul
echo Done. You can delete this .bat file now.
pause
