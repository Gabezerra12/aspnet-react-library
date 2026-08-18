const API_URL = "http://localhost:5175/api/livros";

export async function buscarLivros() {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Não foi possível buscar os livros.");
    }

    return await response.json();
}

export async function adicionarLivro(titulo, autor) {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ titulo, autor })
    });

    if (!response.ok) {
        throw new Error("Não foi possível adicionar o livro.");
    }
}

export async function atualizarLivro(id, titulo, autor) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ titulo, autor })
    });

    if (!response.ok) {
        throw new Error("Não foi possível atualizar o livro.");
    }
}

export async function excluirLivro(id) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    if (!response.ok) {
        throw new Error("Não foi possível excluir o livro.");
    }
}

export async function emprestarLivro(id) {
    const response = await fetch(`${API_URL}/${id}/emprestar`, {
        method: "PUT"
    });

    if (!response.ok) {
        throw new Error("Não foi possível emprestar o livro.");
    }
}

export async function devolverLivro(id) {
    const response = await fetch(`${API_URL}/${id}/devolver`, {
        method: "PUT"
    });

    if (!response.ok) {
        throw new Error("Não foi possível devolver o livro.");
    }
}