const grid = document.getElementById("grid");
const typeFilter = document.getElementById("filter");

const colours = {
  normal: '#A8A77A',
  fire: '#EE8130',
  water: '#6390F0',
  electric: '#F7D02C',
  grass: '#7AC74C',
  ice: '#96D9D6',
  fighting: '#C22E28',
  poison: '#A33EA1',
  ground: '#E2BF65',
  flying: '#A98FF3',
  psychic: '#F95587',
  bug: '#A6B91A',
  rock: '#B6A136',
  ghost: '#735797',
  dragon: '#6F35FC',
  dark: '#705746',
  steel: '#B7B7CE',
  fairy: '#D685AD',
};

const pokemonList = [];

async function getPokemon() {
  try {
    const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=30");
    const data = await res.json();

    for (let item of data.results) {
      const detailRes = await fetch(item.url);
      const detail = await detailRes.json();
      pokemonList.push(detail);
    }

    resPokemon(pokemonList);
  } catch (error) {
    console.log(error);
  }
}

function clearGrid() {
  grid.textContent = "";
}

function resPokemon(list) {
  clearGrid();

  list.forEach(po => {
    const card = document.createElement("div");
    card.className = "pokemon";

    const img = document.createElement("img");
    img.src = po.sprites.front_shiny;
    img.alt = po.name;

    const name = document.createElement("h3");
    name.textContent = po.name;

    const typebox = document.createElement("div");
    po.types.forEach(typ => {
      const span = document.createElement("span");
      span.className = `type ${typ.type.name}`;
      span.textContent = typ.type.name;
      typebox.appendChild(span);
    });

    card.appendChild(img);
    card.appendChild(name);
    card.appendChild(typebox);
    grid.appendChild(card);
  });
}

function filterPokemon(type) {
  if (type === "all") {
    resPokemon(pokemonList);
    return;
  }

  const filterAdd = pokemonList.filter(po =>
    po.types.some(t => t.type.name === type)
  );

  resPokemon(filterAdd);
}

typeFilter.addEventListener("change", event => {
  filterPokemon(event.target.value);
});

getPokemon();
