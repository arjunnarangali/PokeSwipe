import { PokemonAPIResponse, Pokemon } from '../types/pokemon';

const BASE_URL = 'https://pokeapi.co/api/v2/pokemon';
const IMAGE_BASE = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world';
const MAX_POKEMON_ID = 898; 

// Pick a random number for pokemon ID
export const getRandomPokemonId = (excludeIds: number[] = []): number => {
  let id: number;
  do {
    id = Math.floor(Math.random() * MAX_POKEMON_ID) + 1;
  } while (excludeIds.includes(id));
  return id;
};

// Get details for a single pokemon
export const fetchPokemon = async (id: number): Promise<Pokemon> => {
  const response = await fetch(`${BASE_URL}/${id}`);
  if (!response.ok) throw new Error(`Failed to fetch Pokémon #${id}`);

  const data: PokemonAPIResponse = await response.json();

  // Format data for our app
  return {
    id: data.id,
    name: data.name,
    types: data.types.map(t => t.type.name),
    abilities: data.abilities
      .filter(a => !a.is_hidden)
      .map(a => a.ability.name),
    imageUrl: `${IMAGE_BASE}/${data.id}.svg`,
  };
};

// Get a random pokemon that hasn't been seen yet
export const fetchRandomPokemon = async (
  excludeIds: number[] = []
): Promise<Pokemon> => {
  const id = getRandomPokemonId(excludeIds);
  return fetchPokemon(id);
};

// Get a list of pokemon with pagination
export const fetchPokemonList = async (limit: number = 10, offset: number = 0): Promise<Pokemon[]> => {
  try {
    const response = await fetch(`${BASE_URL}?limit=${limit}&offset=${offset}`);
    if (!response.ok) throw new Error('Failed to fetch Pokémon list');
    
    const data = await response.json();
    const results = data.results;
    
    // Get full details for each pokemon in the list
    const promises = results.map(async (p: { name: string, url: string }) => {
      // Get ID from the url string
      const parts = p.url.split('/');
      const id = parseInt(parts[parts.length - 2]);
      return fetchPokemon(id);
    });

    return Promise.all(promises);
  } catch (error) {
    console.error('Error fetching pokemon list:', error);
    throw error;
  }
};
