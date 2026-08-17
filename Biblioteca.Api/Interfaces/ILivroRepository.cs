using Biblioteca.Api.Models;

namespace Biblioteca.Api.Interfaces;

public interface ILivroRepository
{
    List<Livro> BuscarTodos();

    Livro? BuscarPorId(int id);

    void Adicionar(Livro livro);

    bool Remover(int id);

    int GerarProximoId();
}