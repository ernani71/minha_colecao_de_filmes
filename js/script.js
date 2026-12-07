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
        listaFilmes.innerHTML = "";
        
        filmes.forEach(function(filme) {

            const item = document.createElement("div");
            
            //item.textContent = filme.titulo; /////>substituido
            //substituto--V
            item.textContent = `${filme.titulo} - ${filme.diretor} - ${filme.ano} - ${filme.genero} - ${filme.duracao} minutos - ${filme.assistido ? "Assistido" : "Não assistido"}`;
        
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
formulario.addEventListener("submit", function(evento) {

    evento.preventDefault();

    console.log("Formulário enviado!");

});
