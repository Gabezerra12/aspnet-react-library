import { useEffect, useState } from "react";
import {
    buscarLivros,
    adicionarLivro,
    atualizarLivro,
    excluirLivro,
    emprestarLivro,
    devolverLivro
} from "./services/livroService";
import LivroForm from "./components/LivroForm";
import LivroList from "./components/LivroList";
import "./App.css";

function App() {
    const [livros, setLivros] = useState([]);
    const [titulo, setTitulo] = useState("");
    const [autor, setAutor] = useState("");
    const [idEmEdicao, setIdEmEdicao] = useState(null);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");

    useEffect(() => {
        carregarLivros();
    }, []);

    async function carregarLivros() {
        try {
            setCarregando(true);
            const dados = await buscarLivros();
            setLivros(dados);
            setErro("");
        } catch {
            setErro("Erro ao carregar os livros.");
        } finally {
            setCarregando(false);
        }
    }

    function limparFormulario() {
        setTitulo("");
        setAutor("");
        setIdEmEdicao(null);
    }

    async function salvarLivro() {
        if (!titulo.trim() || !autor.trim()) {
            setErro("Preencha título e autor.");
            return;
        }

        try {
            if (idEmEdicao) {
                await atualizarLivro(idEmEdicao, titulo, autor);
            } else {
                await adicionarLivro(titulo, autor);
            }

            limparFormulario();
            await carregarLivros();
        } catch {
            setErro("Erro ao salvar o livro.");
        }
    }

    function editarLivro(livro) {
        setIdEmEdicao(livro.id);
        setTitulo(livro.titulo);
        setAutor(livro.autor);
    }

    async function removerLivro(id) {
        try {
            await excluirLivro(id);

            if (idEmEdicao === id) {
                limparFormulario();
            }

            await carregarLivros();
        } catch {
            setErro("Erro ao excluir o livro.");
        }
    }

    async function alternarEmprestimo(livro) {
        try {
            if (livro.disponivel) {
                await emprestarLivro(livro.id);
            } else {
                await devolverLivro(livro.id);
            }

            await carregarLivros();
        } catch {
            setErro("Erro ao atualizar o empréstimo.");
        }
    }

    return (
        <div className="container">
            <h1>Biblioteca</h1>

            {erro && <p className="erro">{erro}</p>}

            <LivroForm
                titulo={titulo}
                autor={autor}
                emEdicao={idEmEdicao !== null}
                onTituloChange={setTitulo}
                onAutorChange={setAutor}
                onSalvar={salvarLivro}
                onCancelar={limparFormulario}
            />

            <LivroList
                livros={livros}
                carregando={carregando}
                onEditar={editarLivro}
                onExcluir={removerLivro}
                onAlternarEmprestimo={alternarEmprestimo}
            />
        </div>
    );
}

export default App;