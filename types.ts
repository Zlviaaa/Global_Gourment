
export interface Recipe {
  name: string;
  description: string;
  ingredients: { name: string; amount: string; icon: string }[];
  steps: string[];
  cookingTime: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  trivia: string;
}

export interface Country {
  id: string;
  name: string;
  flag: string;
  cuisine: string;
  description: string;
  color: string;
  image: string;
  decorations: {
    bg: string;
    accent: string;
    pattern: string;
    musicTheme: string;
  };
}

export interface ChefAvatar {
  hairStyle: string;
  hairColor: string;
  outfit: string;
  accessory: string;
}

export interface UserProgress {
  points: number;
  level: number;
  gems: number;
  unlockedRecipesCount: number;
}

export type GameState = 'LOBBY' | 'CUSTOMIZE' | 'SELECT_COUNTRY' | 'KITCHEN' | 'SERVING';
