const API_URL = "https://6b10f3f81d9340df4e963161.mockapi.io/filmes";

const formulario = document.getElementById("form-filme");
let filmeEditandoId = null;
const botaoSalvar = formulario.querySelector('button[type="submit"]');

console.log("Conexão com a API configurada!");
console.log(API_URL);


// Buscar todos os filmes na API
async function listarFilmes() {

    
    try {
        const resposta = await fetch(API_URL);

        const filmes = await resposta.json();

        console.log("Filmes cadastrados:", filmes);
        const listaFilmes=document.getElementById("lista-filmes");

        if(filmes.length === 0){
            listaFilmes.textContent ="Sua coleção está vazia. Cadastre seu primeiro filme!"
            return;
        }
        listaFilmes.innerHTML = "";
        
        filmes.forEach(function(filme) {

            const item = document.createElement("div");
            
            //item.textContent = filme.titulo; /////>substituido
            //substituto--V
            item.textContent = `${filme.titulo} - ${filme.diretor} - ${filme.ano} - ${filme.genero} - ${filme.duracao} minutos - ${filme.assistido ? "Assistido" : "Não assistido"}`;
            
            // Criar botão de edição

            const botaoEditar = document.createElement("button");
            botaoEditar.type = "button";
            botaoEditar.textContent = "Editar";
            botaoEditar.addEventListener("click", function() {
            filmeEditandoId = filme.id;
            botaoSalvar.textContent = "Salvar alterações";
            console.log("ID do filme em edição:", filmeEditandoId);
            document.getElementById("titulo").value = filme.titulo;
            document.getElementById("diretor").value = filme.diretor;
            document.getElementById("ano").value = filme.ano;
            document.getElementById("genero").value = filme.genero;
            document.getElementById("duracao").value = filme.duracao;
            document.getElementById("assistido").value = String(filme.assistido);
        });
            item.appendChild(botaoEditar);
            // Criar botão de exclusão
            const botaoExcluir = document.createElement("button");
            botaoExcluir.type = "button";
            botaoExcluir.textContent = "Excluir";
            item.appendChild(botaoExcluir);
            
            listaFilmes.appendChild(item);
            
           
        
        });
        

    } catch (erro) {

        console.error("Erro ao buscar filmes:", erro);

    }

}

// Executar a função
listarFilmes();

// captura o envio do formuláio
//formulario.addEventListener("submit", function(event){

   // evento.preventDefault();
   // console.log("Formulário enviado");
//});
// Capturar o envio do formulário
formulario.addEventListener("submit", async function(evento) {

    evento.preventDefault();

    console.log("Formulário enviado!");
    
    const titulo = document.getElementById("titulo").value;
    const diretor = document.getElementById("diretor").value;
    const ano = Number(document.getElementById("ano").value);
    const genero = document.getElementById("genero").value;
    const duracao = Number(document.getElementById("duracao").value);
    const assistido = document.getElementById("assistido").value === "true";

    console.log(titulo, diretor, ano, genero, duracao, assistido);

    const novoFilme ={
        titulo: titulo,
        diretor: diretor,
        ano: ano,
        genero: genero,
        duracao: duracao,
        assistido: assistido,
    };
    console.log("Novo filme", novoFilme);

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
        console.log("Filme atualizado com sucesso!");
    } else {
        console.log("Filme cadastrado com sucesso!");
    }

    filmeEditandoId = null;

    botaoSalvar.textContent = "Cadastrar filme";

    formulario.reset();

    listarFilmes();

} catch (erro) {

    console.error("Erro ao salvar filme:", erro);

}

});