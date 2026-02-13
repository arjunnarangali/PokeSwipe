// API Response Types
export interface PokemonType {
  type: {
    name: string;
    url: string;
  };
}

export interface PokemonAbility {
  ability: {
    name: string;
    url: string;
  };
  is_hidden: boolean;
}

export interface PokemonAPIResponse {
  id: number;
  name: string;
  types: PokemonType[];
  abilities: PokemonAbility[];
  sprites: {
    other: {
      dream_world: {
        front_default: string;
      };
    };
  };
}

// App Data Models
export interface Pokemon {
  id: number;
  name: string;
  types: string[];
  abilities: string[];
  imageUrl: string;
}

export type SwipeAction = 'like' | 'dislike';
