using Biblioteca.Api.Models;

namespace Biblioteca.Api.Interfaces;

public interface ILivroRepository
{
    List<Livro> BuscarTodos();

    Livro? BuscarPorId(int id);

    void Adicionar(Livro livro);

    bool Atualizar(int id, string titulo, string autor);

    bool Remover(int id);

    int GerarProximoId();
}