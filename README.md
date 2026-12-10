# 🎬 Minha Coleção de Filmes

## 1. Descrição do projeto

O projeto **Minha Coleção de Filmes** consiste no desenvolvimento de um sistema web criado para facilitar a organização e o gerenciamento de coleções de filmes.

A aplicação permitirá que os usuários cadastrem e mantenham informações sobre os filmes de seu interesse, reunindo todos os dados em um único ambiente, de forma simples, prática e organizada.

O sistema tem como objetivo oferecer uma maneira fácil de controlar os filmes cadastrados, permitindo consultar informações, identificar quais filmes já foram assistidos e pesquisar títulos de acordo com suas características.

As informações serão armazenadas em uma API criada na plataforma MockAPI, possibilitando que os dados sejam consultados, cadastrados, atualizados e excluídos por meio do sistema.

## 2. Objetivos do projeto

- Desenvolver uma aplicação web para gerenciar uma coleção de filmes.
- Facilitar o cadastro e a organização das informações dos filmes.
- Permitir que o usuário acompanhe os filmes que já assistiu.
- Aplicar conhecimentos de HTML, CSS e JavaScript.
- Praticar a integração entre uma aplicação web e uma API.

## 3. Funcionalidades do sistema

O sistema contará com as seguintes funcionalidades:

- **Cadastrar filmes:** adicionar novos filmes à coleção.
- **Listar filmes:** visualizar todos os filmes cadastrados.
- **Pesquisar filmes:** localizar filmes por meio de suas informações.
- **Filtrar por gênero:** visualizar filmes de acordo com a categoria selecionada.
- **Editar filmes:** atualizar as informações de um filme cadastrado.
- **Excluir filmes:** remover filmes da coleção.
- **Consultar informações:** acompanhar a quantidade de filmes cadastrados e outras informações da coleção.

## 4. Tema e campos

O tema escolhido para o projeto é **Minha Coleção de Filmes**.

Os campos utilizados para o cadastro dos filmes serão:

| Nome do campo | Tipo de dado | Opções                                                                        |
| ------------- | ------------ | ----------------------------------------------------------------------------- |
| titulo        | String       | Texto                                                                         |
| diretor       | String       | Texto                                                                         |
| ano           | Number       | Ano de lançamento                                                             |
| genero        | String       | Ação, Aventura, Comédia, Drama, Ficção científica, Terror, Animação e Romance |
| duracao       | Number       | Duração em minutos                                                            |
| assistido     | Boolean      | true ou false                                                                 |



## 5. Tecnologias e ferramentas utilizadas

Para o desenvolvimento do projeto, serão utilizadas as seguintes tecnologias e ferramentas:

- **HTML5:** utilizado para construir a estrutura da página.
- **CSS3:** utilizado para estilizar a aplicação e organizar seu layout.
- **JavaScript:** responsável pelas funcionalidades do sistema e pela comunicação com a API.
- **MockAPI:** plataforma utilizada para criar e armazenar os dados dos filmes.
- **Postman:** ferramenta utilizada para testar e documentar as requisições da API.
- **Visual Studio Code:** editor de código utilizado durante o desenvolvimento.
- **Git:** ferramenta utilizada para controlar as versões do projeto.
- **GitHub:** plataforma utilizada para armazenar e disponibilizar o código-fonte.

## 6. Estrutura de pastas e arquivos

O projeto está organizado da seguinte maneira:

```text
projeto-individual/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   └── script.js
│
├── docs/
│   └── colecao-filmes.postman_collection.json
│
└── README.md
```

### Descrição dos arquivos

- `index.html`: contém a estrutura principal da aplicação.
- `css/style.css`: contém os estilos visuais da página.
- `js/script.js`: contém as funcionalidades e a comunicação com a API.
- `docs/`: pasta destinada à documentação da API no Postman.
- `README.md`: apresenta as informações e instruções sobre o projeto.

## 7. API e armazenamento de dados

A aplicação utilizará uma API criada na plataforma **MockAPI**, responsável por armazenar as informações dos filmes cadastrados.

A comunicação entre o sistema web e a API será realizada por meio de requisições HTTP utilizando JavaScript e a função `fetch`.

### Operações da API

| Método HTTP | Operação        | Descrição                              |
| ----------- | --------------- | -------------------------------------- |
| GET         | Listar filmes   | Consultar todos os filmes cadastrados. |
| GET         | Buscar filme    | Consultar um filme específico pelo ID. |
| POST        | Cadastrar filme | Adicionar um novo filme à coleção.     |
| PUT         | Atualizar filme | Modificar as informações de um filme.  |
| DELETE      | Excluir filme   | Remover um filme da coleção.           |

### Endereço da API

**MockAPI:** [Adicionar aqui o endereço da API criada.]

## 8. Documentação e testes da API

A documentação das requisições será realizada utilizando o **Postman**.

Serão documentadas e testadas as seguintes operações:

1. GET — Consultar todos os filmes.
2. GET — Consultar um filme pelo ID.
3. POST — Cadastrar um novo filme.
4. PUT — Atualizar um filme existente.
5. DELETE — Excluir um filme.

A coleção de requisições será exportada e armazenada na pasta `docs` do projeto.

## 9. Como executar o projeto

Para executar o projeto em um computador:

1. Faça o download ou clone o repositório do GitHub.
2. Abra a pasta do projeto no Visual Studio Code.
3. Localize o arquivo `index.html`.
4. Abra o arquivo em um navegador de internet.
5. Utilize as funcionalidades disponíveis para cadastrar, visualizar, pesquisar, editar e excluir filmes.

**Observação:** para que as operações de cadastro, consulta, edição e exclusão funcionem, a API do MockAPI deverá estar configurada e acessível.

## 10. Links do projeto

- **Repositório GitHub:** https://github.com/ernani71/minha_colecao_de_filmes.git
- **API MockAPI:**  https://6b10f3f81d9340df4e963161.mockapi.io/filmes

---

## 11. Autor

Projeto desenvolvido individualmente como atividade do Curso Técnico em Informática para Internet — Módulo II.

**Unidades curriculares:**

- Codificação para Front-End.
- Interação com APIs.
