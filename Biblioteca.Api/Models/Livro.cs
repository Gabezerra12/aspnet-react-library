using System.ComponentModel.DataAnnotations;

namespace Biblioteca.Api.Models;

public class CriarLivroRequest
{
    [Required(ErrorMessage = "O título é obrigatório.")]
    [MaxLength(200, ErrorMessage = "O título deve ter no máximo 200 caracteres.")]
    public string Titulo { get; set; } = string.Empty;

    [Required(ErrorMessage = "O autor é obrigatório.")]
    [MaxLength(150, ErrorMessage = "O autor deve ter no máximo 150 caracteres.")]
    public string Autor { get; set; } = string.Empty;
}