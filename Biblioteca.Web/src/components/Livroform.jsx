import "./LivroForm.css";

function LivroForm({
    titulo,
    autor,
    emEdicao,
    onTituloChange,
    onAutorChange,
    onSalvar,
    onCancelar
}) {
    function aoEnviar(event) {
        event.preventDefault();
        onSalvar();
    }

    return (
        <form className="livro-form" onSubmit={aoEnviar}>
            <div className="livro-form__cabecalho">
                <h2>{emEdicao ? "Editar livro" : "Cadastrar novo livro"}</h2>
                <p>
                    {emEdicao
                        ? "Altere as informações do livro selecionado."
                        : "Preencha os dados para registrar um livro na biblioteca."}
                </p>
            </div>

            <div className="livro-form__campos">
                <div className="livro-form__campo">
                    <label htmlFor="titulo">Título</label>
                    <input
                        id="titulo"
                        type="text"
                        value={titulo}
                        onChange={(event) => onTituloChange(event.target.value)}
                        placeholder="Ex: Dom Casmurro"
                    />
                </div>

                <div className="livro-form__campo">
                    <label htmlFor="autor">Autor</label>
                    <input
                        id="autor"
                        type="text"
                        value={autor}
                        onChange={(event) => onAutorChange(event.target.value)}
                        placeholder="Ex: Machado de Assis"
                    />
                </div>
            </div>

            <div className="livro-form__acoes">
                <button className="btn-form btn-form--principal" type="submit">
                    {emEdicao ? "Salvar alterações" : "Adicionar livro"}
                </button>

                {emEdicao && (
                    <button
                        className="btn-form btn-form--secundario"
                        type="button"
                        onClick={onCancelar}
                    >
                        Cancelar
                    </button>
                )}
            </div>
        </form>
    );
}

export default LivroForm;
