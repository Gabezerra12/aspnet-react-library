using Biblioteca.Api.Interfaces;
using Biblioteca.Api.Models;

namespace Biblioteca.Api.Services;

public class LivroService
{
    private readonly ILivroRepository _repository;

    public LivroService(
        ILivroRepository repository)
    {
        _repository = repository;
    }

    public void AdicionarLivro(
        string titulo,
        string autor)
    {
        Livro livro = new()
        {
            Id = _repository.GerarProximoId(),
            Titulo = titulo,
            Autor = autor,
            Disponivel = true
        };

        _repository.Adicionar(livro);
    }

    public List<Livro> BuscarTodos()
    {
        return _repository.BuscarTodos();
    }

    public Livro? BuscarPorId(int id)
    {
        return _repository.BuscarPorId(id);
    }

    public bool Remover(int id)
    {
        return _repository.Remover(id);
    }

    public bool EmprestarLivro(int id)
    {
        var livro = _repository.BuscarPorId(id);

        if (livro == null)
            return false;

        if (!livro.Disponivel)
            return false;

        livro.Disponivel = false;

        return true;
    }

    public bool DevolverLivro(int id)
    {
        var livro = _repository.BuscarPorId(id);

        if (livro == null)
            return false;

        livro.Disponivel = true;

        return true;
    }
}