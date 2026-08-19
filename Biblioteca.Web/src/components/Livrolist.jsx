import LivroItem from "./LivroItem";
import "./LivroList.css";

function LivroList({
    livros,
    carregando,
    onEditar,
    onExcluir,
    onAlternarEmprestimo
}) {
    if (carregando) {
        return (
            <section className="livros-section">
                <div className="livro-list__mensagem">
                    Carregando livros...
                </div>
            </section>
        );
    }

    return (
        <section className="livros-section">
            <div className="livros-header">
                <div>
                    <h2>Livros cadastrados</h2>
                    <p>Veja abaixo os livros registrados na sua API.</p>
                </div>

                <span className="total-livros">
                    {livros.length} {livros.length === 1 ? "livro" : "livros"}
                </span>
            </div>

            {livros.length === 0 ? (
                <div className="livro-list__mensagem">
                    Nenhum livro cadastrado ainda.
                </div>
            ) : (
                <ul className="livro-list">
                    {livros.map((livro) => (
                        <LivroItem
                            key={livro.id}
                            livro={livro}
                            onEditar={onEditar}
                            onExcluir={onExcluir}
                            onAlternarEmprestimo={onAlternarEmprestimo}
                        />
                    ))}
                </ul>
            )}
        </section>
    );
}

export default LivroList;