# 📚 Biblioteca — ASP.NET Core + React

Projeto full stack de estudo, desenvolvido para praticar **C#**, **ASP.NET Core Web API** e **React** construindo uma aplicação real de ponta a ponta: uma API de gerenciamento de livros com um front-end que consome essa API.

O objetivo principal não foi criar um produto pronto para produção, e sim consolidar conceitos de arquitetura em camadas, comunicação entre front-end e back-end via REST, e organização de componentes em React.

## ✨ Funcionalidades

- Cadastrar livros (título e autor)
- Listar todos os livros cadastrados
- Editar título e autor de um livro
- Excluir livros
- Marcar livro como **emprestado** / **devolvido**
- Validação de dados no back-end (campos obrigatórios e limite de caracteres)

## 🛠️ Tecnologias utilizadas

**Back-end**
- C# / .NET
- ASP.NET Core Web API
- Injeção de dependência nativa do ASP.NET
- Armazenamento em memória (sem banco de dados — dados são reiniciados a cada execução)

**Front-end**
- React
- Vite
- JavaScript (Fetch API para consumo da API REST)
- CSS puro, organizado por componente

## 🧱 Arquitetura

O back-end segue uma separação em camadas clássica:

```
Controller → Service → Repository (via interface)
```

- **Controller**: recebe as requisições HTTP e retorna as respostas
- **Service**: contém as regras de negócio (ex: não permitir emprestar um livro já emprestado)
- **Repository**: responsável pelo acesso aos dados (neste caso, uma lista em memória)
- **Interface (`ILivroRepository`)**: permite trocar a implementação do repositório sem alterar o Service — um primeiro contato com o princípio de inversão de dependência

O front-end é dividido em componentes reutilizáveis:

```
App.jsx
├── components/
│   ├── LivroForm.jsx   → formulário de adicionar/editar
│   ├── LivroList.jsx   → lista de livros
│   └── LivroItem.jsx   → card individual de cada livro
└── services/
    └── livroService.js → centraliza as chamadas HTTP para a API
```

## 📁 Estrutura de pastas

```
aspnet-react-library/
├── Biblioteca.Api/          # Back-end (ASP.NET Core)
│   ├── Controllers/
│   ├── Interfaces/
│   ├── Models/
│   ├── Repositories/
│   ├── Services/
│   └── Program.cs
└── Biblioteca.Web/          # Front-end (React + Vite)
    └── src/
        ├── components/
        ├── services/
        └── App.jsx
```

## ▶️ Como rodar o projeto localmente

### Pré-requisitos
- [.NET SDK](https://dotnet.microsoft.com/download) instalado
- [Node.js](https://nodejs.org/) instalado

### Back-end

```bash
cd Biblioteca.Api
dotnet run
```

A API sobe em `http://localhost:5175` (porta configurada em `launchSettings.json`) e o Swagger fica disponível em `/swagger` no ambiente de desenvolvimento.

### Front-end

```bash
cd Biblioteca.Web
npm install
npm run dev
```

A aplicação React sobe em `http://localhost:5173`.

> ⚠️ O front-end espera a API rodando em `http://localhost:5175`. Se você alterar a porta do back-end, atualize a constante `API_URL` em `src/services/livroService.js`.

## 📌 Endpoints da API

| Método | Rota                          | Descrição                          |
|--------|-------------------------------|-------------------------------------|
| GET    | `/api/livros`                 | Lista todos os livros               |
| GET    | `/api/livros/{id}`            | Busca um livro pelo id              |
| POST   | `/api/livros`                 | Cadastra um novo livro              |
| PUT    | `/api/livros/{id}`            | Atualiza título e autor de um livro |
| DELETE | `/api/livros/{id}`            | Remove um livro                     |
| PUT    | `/api/livros/{id}/emprestar`  | Marca o livro como emprestado       |
| PUT    | `/api/livros/{id}/devolver`   | Marca o livro como disponível       |

## 🚧 Limitações conhecidas (e próximos passos)

Como é um projeto de estudo, algumas coisas ficaram propositalmente simples e são boas oportunidades de evolução futura:

- [ ] Persistência real em banco de dados (hoje os dados são perdidos ao reiniciar a API)
- [ ] Autenticação de usuários
- [ ] Paginação e busca de livros por título/autor
- [ ] Testes automatizados (back-end e front-end)
- [ ] Feedback visual de sucesso/erro mais elaborado no front-end (hoje é apenas uma mensagem de texto)

## 📖 O que aprendi construindo isso

- Como estruturar uma Web API em camadas (Controller/Service/Repository) e o motivo de usar interfaces entre elas
- Configuração de CORS para permitir que o front-end React consuma a API
- Consumo de API REST no React com `fetch`, incluindo tratamento de erros de resposta
- Organização de um projeto React em componentes menores e reutilizáveis, separando estado (em `App.jsx`) de apresentação (nos componentes)

---

Desenvolvido por [Gabriel Ledezma](https://github.com/Gabezerra12) como projeto de estudo.
