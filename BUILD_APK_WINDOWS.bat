@echo off
setlocal
cd /d "%~dp0"
echo =============================================
echo VIRA-LATA - O REI DAS RUAS - BUILD APK
echo =============================================
where node >nul 2>nul || (echo ERRO: Instale Node.js LTS primeiro. & pause & exit /b 1)
where npm >nul 2>nul || (echo ERRO: npm nao encontrado. & pause & exit /b 1)
if not exist "%LOCALAPPDATA%\Android\Sdk" if "%ANDROID_HOME%"=="" if "%ANDROID_SDK_ROOT%"=="" echo AVISO: Android SDK nao detectado. Instale Android Studio e o SDK.
if not exist node_modules (
  echo [1/5] Instalando dependencias...
  call npm install || goto :fail
) else echo [1/5] Dependencias ja instaladas.
if not exist android (
  echo [2/5] Criando projeto Android...
  call npx cap add android || goto :fail
) else echo [2/5] Projeto Android existente.
echo [3/5] Sincronizando arquivos web...
call node scripts/copy-web.js || goto :fail
call npx cap sync android || goto :fail
echo [4/5] Gerando APK debug...
cd android
if exist gradlew.bat (
  call gradlew.bat assembleDebug || goto :fail_android
) else (
  echo ERRO: Gradle Wrapper nao foi criado.
  goto :fail_android
)
cd ..
echo [5/5] APK gerado:
echo %CD%\android\app\build\outputs\apk\debug\app-debug.apk
pause
exit /b 0
:fail_android
cd ..
:fail
echo.
echo FALHA: confira Node.js, Android Studio, SDK e conexao para baixar dependencias.
pause
exit /b 1
