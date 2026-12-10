const formPokedex = document.getElementById('form-pokedex');
const areaResultado = document.getElementById('resultado');
let requisicaoAtual = 0;

function criarCard(pokemon) {
    const nome = pokemon.name.toUpperCase();
    const etiquetasTipos = pokemon.types
        .map((item) => `<span class="badge">${item.type.name}</span>`)
        .join('');

    return `
        <article class="card">
            <img src="${pokemon.sprites.other['official-artwork'].front_default}" alt="${nome}">
            <h2>#${pokemon.id} - ${nome}</h2>
            <div>${etiquetasTipos}</div>
            <p><strong>Altura:</strong> ${pokemon.height / 10} m | <strong>Peso:</strong> ${pokemon.weight / 10} kg</p>
        </article>
    `;
}

async function carregarPokemons() {
    const idRequisicao = ++requisicaoAtual;
    areaResultado.innerHTML = '<p>Carregando Pokémon...</p>';

    try {
        const resposta = await axios.get('https://pokeapi.co/api/v2/pokemon?limit=25');
        const pokemons = await Promise.all(
            resposta.data.results.map(async ({ url }) => {
                const detalhe = await axios.get(url);
                return detalhe.data;
            })
        );

        if (idRequisicao === requisicaoAtual) {
            areaResultado.innerHTML = pokemons.map(criarCard).join('');
        }
    } catch (erro) {
        if (idRequisicao === requisicaoAtual) {
            areaResultado.innerHTML = '<div class="erro">Falha de comunicação com a PokéAPI.</div>';
        }
    }
}

formPokedex.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const termo = document.getElementById('busca-pokemon').value.toLowerCase().trim();
    if (!termo) return;

    const idRequisicao = ++requisicaoAtual;
    areaResultado.innerHTML = '<p>Consultando base de dados...</p>';

    try {
        const resposta = await axios.get(`https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(termo)}`);

        if (idRequisicao === requisicaoAtual) {
            areaResultado.innerHTML = criarCard(resposta.data);
        }
    } catch (erro) {
        if (idRequisicao !== requisicaoAtual) return;

        if (erro.response && erro.response.status === 404) {
            areaResultado.innerHTML = `<div class="erro">Pokémon "${termo}" não encontrado.</div>`;
        } else {
            areaResultado.innerHTML = '<div class="erro">Falha de comunicação com a PokéAPI.</div>';
        }
    }
});

carregarPokemons();