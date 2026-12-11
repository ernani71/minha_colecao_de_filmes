
const API_URL = "https://6b10f3f81d9340df4e963161.mockapi.io/filmes";

// ELEMENTOS DO HTML
const formulario = document.getElementById("form-filme");
const botaoSalvar = formulario.querySelector('button[type="submit"]');
const listaFilmes = document.getElementById("lista-filmes");
const campoPesquisa = document.getElementById("pesquisa-filme");
const botaoPesquisar = document.getElementById("btn-pesquisar");

let filmeEditandoId = null;

// LISTAR E PESQUISAR FILMES - GET
async function listarFilmes(pesquisa = campoPesquisa.value) {
    try {
        const resposta = await fetch(API_URL);

        if (!resposta.ok) {
            throw new Error("Erro ao buscar filmes");
        }

        const filmes = await resposta.json();

        // Filtrar filmes pelo título
        const filmesFiltrados = filmes.filter(function(filme) {
            return filme.titulo.toLowerCase()
                .includes(pesquisa.toLowerCase().trim());
        });

        listaFilmes.innerHTML = "";

        if (filmesFiltrados.length === 0) {
            listaFilmes.textContent = "Nenhum filme encontrado!";
            return;
        }

        filmesFiltrados.forEach(function(filme) {

            const item = document.createElement("div");

            item.textContent = `${filme.titulo} - ${filme.diretor} - ${filme.ano} - ${filme.genero} - ${filme.duracao} minutos - ${filme.assistido ? "Assistido" : "Não assistido"}`;

            // BOTÃO EDITAR
            const botaoEditar = document.createElement("button");
            botaoEditar.type = "button";
            botaoEditar.textContent = "Editar";

            botaoEditar.addEventListener("click", function() {
                editarFilme(filme);
            });

            item.appendChild(botaoEditar);

            // BOTÃO EXCLUIR
            const botaoExcluir = document.createElement("button");
            botaoExcluir.type = "button";
            botaoExcluir.textContent = "Excluir";

            botaoExcluir.addEventListener("click", function() {
                excluirFilme(filme.id);
            });

            item.appendChild(botaoExcluir);

            listaFilmes.appendChild(item);
        });

    } catch (erro) {
        console.error("Erro ao buscar filmes:", erro);
        listaFilmes.textContent = "Erro ao carregar os filmes.";
    }
}

// CADASTRAR E ATUALIZAR FILMES - POST E PUT
formulario.addEventListener("submit", async function(evento) {

    evento.preventDefault();

    const novoFilme = {
        titulo: document.getElementById("titulo").value.trim(),
        diretor: document.getElementById("diretor").value.trim(),
        ano: Number(document.getElementById("ano").value),
        genero: document.getElementById("genero").value,
        duracao: Number(document.getElementById("duracao").value),
        assistido: document.getElementById("assistido").value === "true"
    };

    if (!novoFilme.titulo || !novoFilme.diretor) {
        alert("Preencha corretamente o título e o diretor.");
        return;
    }

    try {
        let url = API_URL;
        let metodo = "POST";

        if (filmeEditandoId !== null) {
            url = `${API_URL}/${filmeEditandoId}`;
            metodo = "PUT";
        }

        const resposta = await fetch(url, {
            method: metodo,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(novoFilme)
        });

        if (!resposta.ok) {
            throw new Error("Erro ao salvar filme");
        }

        if (metodo === "PUT") {
            alert("Filme atualizado com sucesso!");
        } else {
            alert("Filme cadastrado com sucesso!");
        }

        limparFormulario();

        campoPesquisa.value = "";
        listarFilmes();

    } catch (erro) {
        console.error("Erro ao salvar filme:", erro);
        alert("Não foi possível salvar o filme.");
    }
});

// EDITAR FILME
function editarFilme(filme) {

    filmeEditandoId = filme.id;

    document.getElementById("titulo").value = filme.titulo;
    document.getElementById("diretor").value = filme.diretor;
    document.getElementById("ano").value = filme.ano;
    document.getElementById("genero").value = filme.genero;
    document.getElementById("duracao").value = filme.duracao;
    document.getElementById("assistido").value = String(filme.assistido);

    botaoSalvar.textContent = "Salvar alterações";

    formulario.scrollIntoView({
        behavior: "smooth"
    });
}

// EXCLUIR FILME - DELETE
async function excluirFilme(id) {

    const confirmar = confirm("Deseja realmente excluir este filme?");

    if (!confirmar) {
        return;
    }

    try {
        const resposta = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!resposta.ok) {
            throw new Error("Erro ao excluir filme");
        }

        if (filmeEditandoId === id) {
            limparFormulario();
        }

        alert("Filme excluído com sucesso!");

        listarFilmes();

    } catch (erro) {
        console.error("Erro ao excluir filme:", erro);
        alert("Não foi possível excluir o filme.");
    }
}

// PESQUISAR FILMES
botaoPesquisar.addEventListener("click", function() {

    listarFilmes(campoPesquisa.value);
});

// PESQUISAR PRESSIONANDO ENTER
campoPesquisa.addEventListener("keydown", function(evento) {

    if (evento.key === "Enter") {
        evento.preventDefault();
        listarFilmes(campoPesquisa.value);
    }
});

// RESTAURAR A LISTA AO LIMPAR A PESQUISA
campoPesquisa.addEventListener("input", function() {

    if (campoPesquisa.value.trim() === "") {
        listarFilmes("");
    }
});

// LIMPAR FORMULÁRIO
function limparFormulario() {

    formulario.reset();

    filmeEditandoId = null;

    botaoSalvar.textContent = "Cadastrar filme";
}

// INICIAR O SISTEMA
listarFilmes();
