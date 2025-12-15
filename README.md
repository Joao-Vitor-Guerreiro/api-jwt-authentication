# API REST com Autenticação JWT

API REST desenvolvida em .NET 8.0 com autenticação JWT, refresh tokens, roles e permissões.

## Funcionalidades

- Autenticação JWT completa
- Refresh tokens para renovação automática
- Sistema de roles e permissões (Admin, User, Manager)
- Endpoints protegidos com diferentes níveis de acesso
- Swagger/OpenAPI para documentação
- Entity Framework Core
- SQLite para desenvolvimento / SQL Server para produção
- ASP.NET Core Identity
- Interface web para testes

## Tecnologias

- .NET 8.0
- ASP.NET Core
- JWT Authentication
- Entity Framework Core 8.0
- SQLite / SQL Server
- Swagger/OpenAPI
- ASP.NET Core Identity

## Pré-requisitos

- .NET 8.0 SDK
- Visual Studio 2022 ou VS Code (opcional)

## Instalação

### 1. Clone o repositório

```bash
git clone https://github.com/seu-usuario/projeto-jwt.git
cd projeto-jwt
```

### 2. Configure a string de conexão

Edite o arquivo `appsettings.json` e ajuste a string de conexão do SQL Server:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=(localdb)\\mssqllocaldb;Database=ApiJwtAuthDb;Trusted_Connection=true;TrustServerCertificate=true"
  }
}
```

### 3. Configure as chaves JWT

No arquivo `appsettings.json`, você pode personalizar as configurações JWT:

```json
{
  "JwtSettings": {
    "SecretKey": "SuaChaveSecretaSuperSeguraComPeloMenos32Caracteres!",
    "Issuer": "ApiJwtAuth",
    "Audience": "ApiJwtAuthUsers",
    "AccessTokenExpirationMinutes": 15,
    "RefreshTokenExpirationDays": 7
  }
}
```

**Importante**: Em produção, altere a chave secreta e use variáveis de ambiente.

### 4. Execute as migrações do banco de dados

```bash
dotnet ef migrations add InitialCreate
dotnet ef database update
```

Ou, se preferir, o banco será criado automaticamente na primeira execução.

### 5. Execute a aplicação

```bash
dotnet run
```

A API estará disponível em:
- **Interface Web**: `http://localhost:5002/` (Página de Login/Registro)
- **Dashboard**: `http://localhost:5002/dashboard.html` (Após login)
- **Swagger**: `http://localhost:5002/swagger` (Documentação da API)
- **API Endpoints**: `http://localhost:5002/api/...`

## Documentação da API

### Endpoints de Autenticação

#### 1. Registrar Usuário
```http
POST /api/auth/register
Content-Type: application/json

{
  "userName": "usuario123",
  "email": "usuario@example.com",
  "password": "Senha@123",
  "confirmPassword": "Senha@123",
  "fullName": "Nome Completo"
}
```

**Resposta:**
```json
{
  "success": true,
  "message": "Registro realizado",
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "token_refresh_aqui",
  "expiresAt": "2024-01-01T12:00:00Z",
  "user": {
    "id": "user-id",
    "userName": "usuario123",
    "email": "usuario@example.com",
    "fullName": "Nome Completo",
    "roles": ["User"]
  }
}
```

#### 2. Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "emailOrUserName": "usuario@example.com",
  "password": "Senha@123"
}
```

#### 3. Renovar Token
```http
POST /api/auth/refresh
Content-Type: application/json

{
  "accessToken": "token_expirado",
  "refreshToken": "refresh_token_valido"
}
```

#### 4. Logout
```http
POST /api/auth/logout
Authorization: Bearer {accessToken}
Content-Type: application/json

"refresh_token_aqui" // opcional - se não informado, revoga todos
```

### Endpoints Protegidos

#### 1. Obter Dados do Usuário Autenticado
```http
GET /api/users/me
Authorization: Bearer {accessToken}
```

#### 2. Listar Todos os Usuários (Admin apenas)
```http
GET /api/users
Authorization: Bearer {accessToken}
```

#### 3. Endpoint Público (Autenticado)
```http
GET /api/protected/public
Authorization: Bearer {accessToken}
```

#### 4. Endpoint Admin
```http
GET /api/protected/admin
Authorization: Bearer {accessToken}
```

#### 5. Endpoint Manager
```http
GET /api/protected/manager
Authorization: Bearer {accessToken}
```

#### 6. Informações do Token
```http
GET /api/protected/token-info
Authorization: Bearer {accessToken}
```

## Usuário Padrão

Ao iniciar, um usuário admin é criado automaticamente:

- Email: `admin@example.com`
- Senha: `Admin@123`
- Role: `Admin`

**Altere essas credenciais em produção!**

## Segurança

### Implementações

- JWT com assinatura HMAC-SHA256
- Refresh tokens com expiração configurável
- Hash de senhas com Identity
- Validação de senha forte
- Lockout após tentativas falhadas
- Tokens revogáveis
- CORS configurado

## Estrutura do Projeto

```
projeto-jwt/
├── Controllers/
│   ├── AuthController.cs
│   ├── UsersController.cs
│   └── ProtectedController.cs
├── Data/
│   └── ApplicationDbContext.cs
├── Models/
│   ├── ApplicationUser.cs
│   ├── RefreshToken.cs
│   └── DTOs/
│       ├── AuthRequest.cs
│       └── AuthResponse.cs
├── Services/
│   ├── IAuthService.cs
│   ├── AuthService.cs
│   ├── ITokenService.cs
│   └── TokenService.cs
├── wwwroot/
│   ├── index.html
│   ├── dashboard.html
│   ├── css/
│   └── js/
├── Program.cs
├── appsettings.json
└── ApiJwtAuth.csproj
```

## Testando a API

### Swagger

1. Acesse `http://localhost:5002/swagger`
2. Clique em "Authorize"
3. Cole o token: `Bearer {seu_token}`
4. Teste os endpoints

### Postman/Insomnia

1. Faça login para obter o token
2. Use no header: `Authorization: Bearer {token}`
3. Teste os endpoints protegidos

## Deploy

Para produção, configure:
- String de conexão do banco
- Variáveis de ambiente para JWT
- HTTPS obrigatório

## Licença

MIT License - veja [LICENSE](LICENSE)

## Autor

João Vitor Guerreiro
- LinkedIn: [seu-perfil](https://www.linkedin.com/in/seu-perfil)
- GitHub: [@seu-usuario](https://github.com/seu-usuario)

