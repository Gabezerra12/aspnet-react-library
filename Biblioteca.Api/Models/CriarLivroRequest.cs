namespace Biblioteca.Api.Models;

public class CriarLivroRequest
{
    public string Titulo { get; set; } = string.Empty;

    public string Autor { get; set; } = string.Empty;
}