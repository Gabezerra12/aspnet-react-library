using Biblioteca.Api.Models;
using Biblioteca.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace Biblioteca.Api.Controllers;

[ApiController]
[Route("api/livros")]
public class LivroController : ControllerBase
{
    private readonly LivroService _service;

    public LivroController(
        LivroService service)
    {
        _service = service;
    }

    [HttpGet]
    public IActionResult BuscarTodos()
    {
        var livros = _service.BuscarTodos();

        return Ok(livros);
    }

    [HttpGet("{id}")]
    public IActionResult BuscarPorId(int id)
    {
        var livro = _service.BuscarPorId(id);

        if (livro == null)
        {
            return NotFound();
        }

        return Ok(livro);
    }

    [HttpPost]
    public IActionResult Adicionar(
        [FromBody] CriarLivroRequest request)
    {
        // Com [ApiController], se o request não passar nas validações
        // de CriarLivroRequest (Required/MaxLength), o ASP.NET já
        // devolve 400 automaticamente antes de chegar aqui.
        _service.AdicionarLivro(
            request.Titulo,
            request.Autor);

        return Ok();
    }

    [HttpPut("{id}")]
    public IActionResult Atualizar(
        int id,
        [FromBody] AtualizarLivroRequest request)
    {
        bool sucesso =
            _service.AtualizarLivro(id, request.Titulo, request.Autor);

        if (!sucesso)
        {
            return NotFound("Livro não encontrado.");
        }

        return Ok();
    }

    [HttpDelete("{id}")]
    public IActionResult Remover(int id)
    {
        bool removido =
            _service.Remover(id);

        if (!removido)
        {
            return NotFound();
        }

        return NoContent();
    }

    [HttpPut("{id}/emprestar")]
    public IActionResult Emprestar(int id)
    {
        bool sucesso =
            _service.EmprestarLivro(id);

        if (!sucesso)
        {
            return BadRequest(
                "Livro não encontrado ou já emprestado.");
        }

        return Ok();
    }

    [HttpPut("{id}/devolver")]
    public IActionResult Devolver(int id)
    {
        bool sucesso =
            _service.DevolverLivro(id);

        if (!sucesso)
        {
            return BadRequest(
                "Livro não encontrado.");
        }

        return Ok();
    }
}