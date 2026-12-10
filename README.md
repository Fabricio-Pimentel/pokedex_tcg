### **PokéCards TCG**

O **PokéCards TCG** é um portal web multipáginas que consome a API REST pública PokéAPI para exibir os personagens na forma de cartas colecionáveis interativas no estilo TCG. O projeto integra o desenvolvimento frontend (HTML5, CSS3 Grid/Flexbox e JavaScript ES6 assíncrono) com a Engenharia de Software, incluindo a especificação de requisitos, gestão ágil (Scrum/Kanban) e versionamento colaborativo via GitHub.

O portal é composto obrigatoriamente por **6 páginas HTML** integradas por uma barra de navegação superior global:

1. **index.html**: Página de apresentação do projeto, abordando o propósito do portal, contextualização da PokéAPI e tecnologias utilizadas.
2. **4 Páginas Elementais (** **agua.html** **,** **fogo.html** **,** **planta.html** **,** **terra.html** **)**: Páginas temáticas que renderizam dinamicamente, no mínimo, **6 cartas colecionáveis** de Pokémon da respectiva categoria.
3. **equipe.html**: Vitrine de apresentação dos alunos com foto local, nome completo, papel na metodologia ágil, atribuições técnicas e link do GitHub individual.

----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

#### **Requisitos Funcionais (RFs)**

* **RF01**: A página de cada tipo elemental deve consultar o endpoint de tipos da PokéAPI e renderizar dinamicamente pelo menos 6 cartas de personagens pertencentes àquela categoria.
* **RF02**: O sistema deve consultar as informações detalhadas de cada Pokémon (ilustração oficial, tipos, altura e peso) executando requisições assíncronas paralelas via `Promise.all`.
* **RF03**: O sistema deve exibir um estado ou componente visual de carregamento (*loading*) enquanto as informações das cartas estiverem sendo requisitadas da API.
* **RF04**: O sistema deve tratar exceções de rede e exibir uma mensagem amigável de erro de conexão caso a requisição à PokéAPI falhe.
* **RF05**: O portal deve disponibilizar um menu de navegação global consistente em todas as páginas para permitir a transição sem links quebrados entre a apresentação, os elementos e a equipe.
* **RF06**: A página da equipe deve renderizar a vitrine com foto local, nome completo, papel na metodologia ágil, atribuições no projeto e link do perfil no GitHub de cada integrante.

#### **Requisitos Não Funcionais (RNFs)**

* **RNF01**: A listagem de cartas colecionáveis deve ser responsiva, exibindo 3 colunas em telas Desktop, 2 colunas em Tablets e 1 coluna em Smartphones através de CSS Grid ou Flexbox.
* **RNF02**: O código frontend deve ser construído com HTML5 semântico e CSS3 modularizado por responsabilidade (estilos globais, anatomia dos cards e temas elementais).
* **RNF03**: As cartas devem simular a estética de cards colecionáveis de livraria, apresentando bordas com cantos arredondados na cor do elemento, cabeçalho estilizado, badges de tipos e destaque para a ilustração oficial.
* **RNF04**: Toda a lógica de consumo assíncrono de dados da PokéAPI e manipulação do DOM deve ser centralizada exclusivamente no arquivo `js/api.js`.
* **RNF05**: Todas as fotografias dos integrantes devem ser armazenadas localmente no repositório e acessadas via caminhos relativos na pasta `img/equipe/`.

#### **Regras de Negócio (RNs)**

* **RN01 (Conversão de Medidas)**: Como a PokéAPI retorna a altura em decímetros e o peso em hectogramas, o sistema deve obrigatoriamente converter a altura dividindo por 10 (exibindo em metros `m`) e o peso dividindo por 10 (exibindo em quilogramas `kg`).
* **RN02 (Cabeçalho da Carta)**: O nome de cada Pokémon deve ser exibido obrigatoriamente formatado em letras maiúsculas (`UPPERCASE`), antecedido pelo seu número de identificação na Pokédex (`#ID`) no topo do card.
* **RN03 (Arte Oficial)**: As imagens exibidas nos cards devem ser obtidas estritamente a partir da chave de arte oficial (`sprites.other['official-artwork'].front_default`) fornecida pela PokéAPI
* **RN04 (Fluxo de Versionamento)**: É terminantemente proibido realizar commits diretos na branch principal (`main`), sendo obrigatório trabalhar em *branches* por funcionalidade e realizar submissões via Pull Requests revisados por outro membro do grupo antes do *merge*.

----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

| Alunos | Links [GitHub] |
| --- | --- |
| Arthur Ribas | https://github.com/arthurribas-spec |
| Davi Capeline | https://github.com/davicapeline |
| Fabricio (tech lead) | https://github.com/Fabricio-Pimentel |
| Guilherme (PO) | https://github.com/guilhermemr25 |
| Igor Kalil | https://github.com/Igor-Kalil |
| Ygor Silva | https://github.com/ygor2526 |
| Leonardo Santos | https://github.com/leonardossantos8-ui |
