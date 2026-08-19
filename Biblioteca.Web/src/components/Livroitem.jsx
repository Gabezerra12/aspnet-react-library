import "./LivroItem.css";

function LivroItem({ livro, onEditar, onExcluir, onAlternarEmprestimo }) {
    return (
        <li className="livro-item">
            <div className="livro-item__conteudo">
                <div className="livro-item__topo">
                    <h3>{livro.titulo}</h3>

                    <span
                        className={
                            livro.disponivel
                                ? "livro-status livro-status--disponivel"
                                : "livro-status livro-status--emprestado"
                        }
                    >
                        {livro.disponivel ? "Disponível" : "Emprestado"}
                    </span>
                </div>

                <p className="livro-item__autor">
                    <strong>Autor:</strong> {livro.autor}
                </p>

                <p className="livro-item__id">
                    <strong>ID:</strong> {livro.id}
                </p>
            </div>

            <div className="livro-item__acoes">
                <button
                    className={
                        livro.disponivel
                            ? "btn btn-emprestar"
                            : "btn btn-devolver"
                    }
                    onClick={() => onAlternarEmprestimo(livro)}
                >
                    {livro.disponivel ? "Emprestar" : "Devolver"}
                </button>

                <button
                    className="btn btn-editar"
                    onClick={() => onEditar(livro)}
                >
                    Editar
                </button>

                <button
                    className="btn btn-excluir"
                    onClick={() => onExcluir(livro.id)}
                >
                    Excluir
                </button>
            </div>
        </li>
    );
}

export default LivroItem;