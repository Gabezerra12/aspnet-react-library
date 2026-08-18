using Biblioteca.Api.Interfaces;
using Biblioteca.Api.Models;

namespace Biblioteca.Api.Repositories;

// Repositório em memória. Como é registrado como Singleton (ver Program.cs),
// o mesmo _livros é compartilhado por todas as requisições — por isso
// usamos "lock" para evitar condições de corrida quando duas requisições
// chegam ao mesmo tempo.
public class LivroRepository : ILivroRepository
{
    private readonly List<Livro> _livros = new();
    private readonly object _lock = new();

    private int _proximoId = 1;

    public int GerarProximoId()
    {
        lock (_lock)
        {
            return _proximoId++;
        }
    }

    public List<Livro> BuscarTodos()
    {
        lock (_lock)
        {
            // Retorna uma cópia para evitar que quem consome a lista
            // altere a coleção interna do repositório por acidente.
            return new List<Livro>(_livros);
        }
    }

    public Livro? BuscarPorId(int id)
    {
        lock (_lock)
        {
            return _livros.FirstOrDefault(x => x.Id == id);
        }
    }

    public void Adicionar(Livro livro)
    {
        lock (_lock)
        {
            _livros.Add(livro);
        }
    }

    public bool Atualizar(int id, string titulo, string autor)
    {
        lock (_lock)
        {
            var livro = _livros.FirstOrDefault(x => x.Id == id);

            if (livro == null)
                return false;

            livro.Titulo = titulo;
            livro.Autor = autor;

            return true;
        }
    }

    public bool Remover(int id)
    {
        lock (_lock)
        {
            var livro = _livros.FirstOrDefault(x => x.Id == id);

            if (livro == null)
                return false;

            _livros.Remove(livro);

            return true;
        }
    }
}