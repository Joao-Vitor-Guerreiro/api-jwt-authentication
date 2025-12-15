# Script para iniciar o projeto
Write-Host "=== Iniciando Projeto API JWT ===" -ForegroundColor Cyan
Write-Host ""

# Verificar se o .NET está instalado
Write-Host "Verificando instalação do .NET..." -ForegroundColor Yellow
try {
    $dotnetVersion = dotnet --version
    Write-Host "✓ .NET instalado: $dotnetVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ .NET não encontrado!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Por favor, instale o .NET 8.0 SDK:" -ForegroundColor Yellow
    Write-Host "https://dotnet.microsoft.com/download/dotnet/8.0" -ForegroundColor Cyan
    exit 1
}

Write-Host ""

# Restaurar dependências
Write-Host "Restaurando dependências do NuGet..." -ForegroundColor Yellow
dotnet restore
if ($LASTEXITCODE -ne 0) {
    Write-Host "✗ Erro ao restaurar dependências" -ForegroundColor Red
    exit 1
}
Write-Host "✓ Dependências restauradas" -ForegroundColor Green
Write-Host ""

# Criar banco de dados (se necessário)
Write-Host "Verificando banco de dados..." -ForegroundColor Yellow
Write-Host "O banco será criado automaticamente na primeira execução" -ForegroundColor Gray
Write-Host ""

# Executar o projeto
Write-Host "Iniciando a aplicação..." -ForegroundColor Yellow
Write-Host ""
Write-Host "A API estará disponível em:" -ForegroundColor Cyan
Write-Host "  - Swagger: https://localhost:5003 ou http://localhost:5002" -ForegroundColor White
Write-Host "  - API: https://localhost:5003/api" -ForegroundColor White
Write-Host ""
Write-Host "Pressione Ctrl+C para parar a aplicação" -ForegroundColor Gray
Write-Host ""

dotnet run

