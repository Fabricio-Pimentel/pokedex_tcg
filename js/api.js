const formPokedex = document.getElementById('form-pokedex');
const areaResultado = document.getElementById('resultado');
const resetar = document.getElementById('resetar');
const buscaPokemon = document.getElementById('busca-pokemon');
const formBuscaHeader = document.getElementById('search-form');
const buscaHeader = document.getElementById('search-input');
let requisicaoAtual = 0;
const tipoDaPagina = document.body.dataset.tipo || 'todos';

function criarCard(pokemon) {
    const nome = pokemon.name.toUpperCase();
    const etiquetasTipos = pokemon.types
        .map((item) => `<span class="badge tipo-${item.type.name}">${item.type.name}</span>`)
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

resetar.addEventListener('click', () => {
    buscaPokemon.value = '';
    carregarPokemons();
});

async function carregarPokemons() {
    const idRequisicao = ++requisicaoAtual;
    areaResultado.innerHTML = '<p>Carregando Pokémon...</p>';

    try {
        const endpoint = tipoDaPagina === 'todos'
            ? 'pokemon?limit=25'
            : `type/${encodeURIComponent(tipoDaPagina)}`;
        const resposta = await axios.get(`https://pokeapi.co/api/v2/${endpoint}`);
        const lista = tipoDaPagina === 'todos'
            ? resposta.data.results
            : resposta.data.pokemon.map(({ pokemon }) => pokemon);
        const pokemonsTreecko = tipoDaPagina === 'grass'
            ? [252, 253, 254].map((id) => ({ url: `https://pokeapi.co/api/v2/pokemon/${id}/` }))
            : [];
        const urlsAdicionados = new Set();
        const listaPokemon = [...lista.slice(0, 25), ...pokemonsTreecko]
            .filter(({ url }) => {
                if (urlsAdicionados.has(url)) return false;
                urlsAdicionados.add(url);
                return true;
            });
        const pokemons = await Promise.all(
            listaPokemon.map(async ({ url }) => {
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

async function pesquisarPokemon(termo) {
    termo = termo.toLowerCase().trim();
    if (!termo) return;

    const idRequisicao = ++requisicaoAtual;
    areaResultado.innerHTML = '<p>Consultando base de dados...</p>';

    try {
        const resposta = await axios.get(`https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(termo)}`);

        if (idRequisicao === requisicaoAtual) {
            const pokemon = resposta.data;
            const pertenceAoTipo = tipoDaPagina === 'todos'
                || pokemon.types.some(({ type }) => type.name === tipoDaPagina);

            if (!pertenceAoTipo) {
                areaResultado.innerHTML = `<div class="erro">${pokemon.name} não pertence ao tipo desta página.</div>`;
                return;
            }

            areaResultado.innerHTML = criarCard(pokemon);
        }
    } catch (erro) {
        if (idRequisicao !== requisicaoAtual) return;

        if (erro.response && erro.response.status === 404) {
            areaResultado.innerHTML = `<div class="erro">Pokémon "${termo}" não encontrado.</div>`;
        } else {
            areaResultado.innerHTML = '<div class="erro">Falha de comunicação com a PokéAPI.</div>';
        }
    }
}

formPokedex.addEventListener('submit', (evento) => {
    evento.preventDefault();
    pesquisarPokemon(buscaPokemon.value);
});

if (formBuscaHeader) {
    formBuscaHeader.addEventListener('submit', (evento) => {
        evento.preventDefault();
        buscaPokemon.value = buscaHeader.value;
        pesquisarPokemon(buscaHeader.value);
    });
}

carregarPokemons();