using Biblioteca.Api.Interfaces;
using Biblioteca.Api.Models;

namespace Biblioteca.Api.Repositories;

public class LivroRepository : ILivroRepository
{
    private readonly List<Livro> _livros =
        new List<Livro>();

    private int _proximoId = 1;

    public int GerarProximoId()
    {
        return _proximoId++;
    }

    public List<Livro> BuscarTodos()
    {
        return _livros;
    }

    public Livro? BuscarPorId(int id)
    {
        return _livros
            .FirstOrDefault(x => x.Id == id);
    }

    public void Adicionar(Livro livro)
    {
        _livros.Add(livro);
    }

    public bool Remover(int id)
    {
        var livro = BuscarPorId(id);

        if (livro == null)
            return false;

        _livros.Remove(livro);

        return true;
    }
}