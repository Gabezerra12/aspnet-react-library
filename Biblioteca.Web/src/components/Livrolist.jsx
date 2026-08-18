import LivroItem from "./LivroItem";
import "./LivroList.css";

function LivroList({ livros, carregando, onEditar, onExcluir, onAlternarEmprestimo }) {
    if (carregando) {
        return <p className="livro-list__mensagem">Carregando...</p>;
    }

    if (livros.length === 0) {
        return (
            <p className="livro-list__mensagem">
                Nenhum livro cadastrado ainda.
            </p>
        );
    }

    return (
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
    );
}

export default LivroList;