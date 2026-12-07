const API_URL = "https://6b10f3f81d9340df4e963161.mockapi.io/filmes";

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

    } catch (erro) {

        console.error("Erro ao buscar filmes:", erro);

    }

}

// Executar a função
listarFilmes();
