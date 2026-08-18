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
  function aoEnviar(e) {
    e.preventDefault();
    onSalvar();
  }

  return (
    <form className="livro-form" onSubmit={aoEnviar}>
      <input
        placeholder="Título"
        value={titulo}
        onChange={(e) => onTituloChange(e.target.value)}
      />

      <input
        placeholder="Autor"
        value={autor}
        onChange={(e) => onAutorChange(e.target.value)}
      />

      <div className="livro-form__acoes">
        <button type="submit">
          {emEdicao ? "Salvar alterações" : "Adicionar"}
        </button>

        {emEdicao && (
          <button
            type="button"
            className="btn-secundario"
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