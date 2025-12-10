@echo off
echo ========================================
echo   LEHRER - Inicializador Automatico
echo ========================================
echo.

REM Verificar se Docker está rodando
echo [1/4] Verificando Docker...
docker ps >nul 2>&1
if errorlevel 1 (
    echo [ERRO] Docker Desktop nao esta rodando!
    echo Por favor, inicie o Docker Desktop e execute este script novamente.
    pause
    exit /b 1
)
echo [OK] Docker esta rodando
echo.

REM Iniciar containers
echo [2/4] Iniciando PostgreSQL...
docker-compose up -d
echo [OK] Aguardando 10 segundos para PostgreSQL inicializar...
timeout /t 10 /nobreak >nul
echo.

REM Criar usuario de teste
echo [3/4] Criando usuario de teste...
call npx ts-node -r dotenv/config create-test-user.ts
echo.

REM Instruções finais
echo [4/4] Proximos passos:
echo.
echo Abra 2 NOVOS TERMINAIS e execute:
echo.
echo   Terminal 1 ^(API^):
echo   cd apps\api
echo   npm run start:dev
echo.
echo   Terminal 2 ^(Frontend^):
echo   cd apps\web
echo   npm run dev
echo.
echo Depois acesse: http://localhost:3000/login
echo.
echo Credenciais:
echo   Email: test@lehrer.com
echo   Senha: test123
echo.
pause
