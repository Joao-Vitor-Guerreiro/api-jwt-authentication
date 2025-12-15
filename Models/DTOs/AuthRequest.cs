using System.ComponentModel.DataAnnotations;

namespace ApiJwtAuth.Models.DTOs;

public class RegisterRequest
{
    [Required(ErrorMessage = "Nome de usuário obrigatório")]
    [MinLength(3, ErrorMessage = "Mínimo 3 caracteres")]
    public string UserName { get; set; } = string.Empty;

    [Required(ErrorMessage = "Email obrigatório")]
    [EmailAddress(ErrorMessage = "Email inválido")]
    public string Email { get; set; } = string.Empty;

    [Required(ErrorMessage = "Senha obrigatória")]
    [MinLength(8, ErrorMessage = "Mínimo 8 caracteres")]
    [RegularExpression(@"^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$",
        ErrorMessage = "Senha deve ter: maiúscula, minúscula, número e caractere especial")]
    public string Password { get; set; } = string.Empty;

    [Required(ErrorMessage = "Confirmação obrigatória")]
    [Compare("Password", ErrorMessage = "Senhas não coincidem")]
    public string ConfirmPassword { get; set; } = string.Empty;

    public string? FullName { get; set; }
}

public class LoginRequest
{
    [Required(ErrorMessage = "Email ou usuário obrigatório")]
    public string EmailOrUserName { get; set; } = string.Empty;

    [Required(ErrorMessage = "Senha obrigatória")]
    public string Password { get; set; } = string.Empty;
}

public class RefreshTokenRequest
{
    [Required(ErrorMessage = "Access token obrigatório")]
    public string AccessToken { get; set; } = string.Empty;

    [Required(ErrorMessage = "Refresh token obrigatório")]
    public string RefreshToken { get; set; } = string.Empty;
}

