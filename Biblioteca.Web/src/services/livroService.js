const API_URL = "http://localhost:5175/api/livros";

export async function buscarLivros() {
    const response =
        await fetch(API_URL);

    return await response.json();
}

export async function adicionarLivro(
    titulo,
    autor
) {
    await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            titulo,
            autor
        })
    });
}
export async function excluirLivro(
  id
) {
  await fetch(
    `${API_URL}/${id}`,
    {
      method: "DELETE"
    }
  );
}
export async function emprestarLivro(
  id
) {
  await fetch(
    `${API_URL}/${id}/emprestar`,
    {
      method: "PUT"
    }
  );
}
export async function devolverLivro(
  id
) {
  await fetch(
    `${API_URL}/${id}/devolver`,
    {
      method: "PUT"
    }
  );
}
export async function atualizarLivro(
  id,
  titulo,
  autor
) {
  await fetch(
    `${API_URL}/${id}`,
    {
      method: "PUT",
      headers: {
        "Content-Type":
        "application/json"
      },
      body: JSON.stringify({
        titulo,
        autor
      })
    }
  );
}

export async function buscarLivros() {
    const response =
        await fetch(API_URL);

    return await response.json();
}

export async function adicionarLivro(
    titulo,
    autor
) {
    await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            titulo,
            autor
        })
    });
}
export async function excluirLivro(
  id
) {
  await fetch(
    `${API_URL}/${id}`,
    {
      method: "DELETE"
    }
  );
}
export async function emprestarLivro(
  id
) {
  await fetch(
    `${API_URL}/${id}/emprestar`,
    {
      method: "PUT"
    }
  );
}
export async function devolverLivro(
  id
) {
  await fetch(
    `${API_URL}/${id}/devolver`,
    {
      method: "PUT"
    }
  );
}
export async function atualizarLivro(
  id,
  titulo,
  autor
) {
  await fetch(
    `${API_URL}/${id}`,
    {
      method: "PUT",
      headers: {
        "Content-Type":
        "application/json"
      },
      body: JSON.stringify({
        titulo,
        autor
      })
    }
  );
}