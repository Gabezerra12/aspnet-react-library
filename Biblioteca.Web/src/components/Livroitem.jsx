import "./LivroItem.css";

function LivroItem({ livro, onEditar, onExcluir, onAlternarEmprestimo }) {
    return (
        <li className="livro-item">
            <div className="livro-item__info">
                <strong>{livro.titulo}</strong>
                <span className="livro-item__autor">{livro.autor}</span>
                <span
                    className={
                        livro.disponivel
                            ? "livro-item__status livro-item__status--disponivel"
                            : "livro-item__status livro-item__status--emprestado"
                    }
                >
                    {livro.disponivel ? "Disponível" : "Emprestado"}
                </span>
            </div>

            <div className="livro-item__acoes">
                <button onClick={() => onAlternarEmprestimo(livro)}>
                    {livro.disponivel ? "Emprestar" : "Devolver"}
                </button>
                <button className="btn-secundario" onClick={() => onEditar(livro)}>
                    Editar
                </button>
                <button className="btn-perigo" onClick={() => onExcluir(livro.id)}>
                    Excluir
                </button>
            </div>
        </li>
    );
}

export default LivroItem;