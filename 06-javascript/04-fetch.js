const pokemonColors = {
  normal: '#A8A77A',
  fire: '#EE8130',
  water: '#6390F0',
  electric: '#F7D02C',
  grass: '#7AC74C',
  ice: '#96D9D6',
  fighting: '#C22E28',
  poison: '#ea7ce8',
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

// Add your code here
const navbar = document.querySelector('.navbar');
const container = document.querySelector('#pokemon-container');
const loader = document.querySelector('#loader');
const message = document.querySelector('#message');

let pokemons = [];

//add layout class
container.classList.add('pokemon-container');

//create search input.
const searchInput = document.createElement('input');

searchInput.type = 'search';
searchInput.placeholder = 'Search Pokémon...';
searchInput.setAttribute('aria-label', 'Search Pokémon by name');
searchInput.classList.add('search-input');
searchInput.disabled = true;

navbar.append(searchInput);

//fetch a URL and convert its response into JS data
const getJSON = async function (url) 
{
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json();
};

//build one pokemon card
const createPokemonCard = function (pokemon) 
{
  const card = document.createElement('article');
  card.classList.add('pokemon-card');

  const heading = document.createElement('h2');
  heading.textContent = pokemon.name;

  const image = document.createElement('img');
  image.classList.add('pokemon-image');
  image.alt = pokemon.name;
  image.src =
    pokemon.sprites.other['official-artwork'].front_default ||
    pokemon.sprites.front_default;

  const types = document.createElement('div');
  types.classList.add('pokemon-types');

  pokemon.types.forEach((entry) => 
  {
    const typeName = entry.type.name;
    const badge = document.createElement('span');

    badge.classList.add('pokemon-type');
    badge.textContent = typeName;
    badge.style.backgroundColor = pokemonColors[typeName];

    types.append(badge);
  });

  card.append(heading, image, types);

  return card;
};

//display pokemon matching the current search
const renderPokemons = function () 
{
  const query = searchInput.value.trim().toLowerCase();

  const matches = pokemons.filter((pokemon) => 
  {
    return pokemon.name.toLowerCase().includes(query);
  });

  container.replaceChildren();

  matches.forEach((pokemon) => 
  {
    container.append(createPokemonCard(pokemon));
  });

  container.hidden = matches.length === 0;

  message.textContent = 'No Pokémon matched your search.';
  message.hidden = matches.length > 0;
};

//load the first 25 pokemon
const fetchPokemons = async function () 
{
  try 
  {
    const data = await getJSON(
      'https://pokeapi.co/api/v2/pokemon?limit=25&offset=0'
    );

    pokemons = await Promise.all(
      data.results.map((pokemon) => getJSON(pokemon.url))
    );

    renderPokemons();
    searchInput.disabled = false;
  } catch (error) 
  {
    message.textContent =
      'Could not load Pokémon. Please refresh the page to try again.';
    message.hidden = false;

    console.error(error);
  } finally 
  {
    loader.hidden = true;
  }
};

searchInput.addEventListener('input', renderPokemons);

fetchPokemons();