@echo off
echo === Iniciando Projeto API JWT ===
echo.

REM Verificar se o .NET está instalado
echo Verificando instalação do .NET...
dotnet --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERRO] .NET nao encontrado!
    echo.
    echo Por favor, instale o .NET 8.0 SDK:
    echo https://dotnet.microsoft.com/download/dotnet/8.0
    pause
    exit /b 1
)

echo [OK] .NET instalado
echo.

REM Restaurar dependências
echo Restaurando dependencias do NuGet...
dotnet restore
if %errorlevel% neq 0 (
    echo [ERRO] Erro ao restaurar dependencias
    pause
    exit /b 1
)
echo [OK] Dependencias restauradas
echo.

REM Executar o projeto
echo Iniciando a aplicacao...
echo.
echo A API estara disponivel em:
echo   - Swagger: https://localhost:5003 ou http://localhost:5002
echo   - API: https://localhost:5003/api
echo.
echo Pressione Ctrl+C para parar a aplicacao
echo.

dotnet run

pause

