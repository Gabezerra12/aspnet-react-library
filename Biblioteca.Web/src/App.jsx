import { useState } from "react";

function App() {
  const [titulo, setTitulo] = useState("");
  const [autor, setAutor] = useState("");

  function cadastrarLivro() {
    console.log({
      titulo,
      autor
    });
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Biblioteca</h1>

      <input
        placeholder="Título"
        value={titulo}
        onChange={(e) =>
          setTitulo(e.target.value)}
      />

      <br />
      <br />

      <input
        placeholder="Autor"
        value={autor}
        onChange={(e) =>
          setAutor(e.target.value)}
      />

      <br />
      <br />

      <button onClick={cadastrarLivro}>
        Adicionar
      </button>
    </div>
  );
}

export default App;