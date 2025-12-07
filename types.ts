
export interface CharacterStats {
  age: number;
  health: number;
  happiness: number;
  wealth: number;
}

export interface Choice {
  text: string;
  outcome: {
    health: number;
    happiness: number;
    wealth: number;
  };
}

export interface GameEvent {
  description: string;
  choices: Choice[];
}

export enum GameState {
  Start = 'START',
  Playing = 'PLAYING',
  GameOver = 'GAME_OVER',
}

export enum LifeStage {
    Infant = 'Infant',
    Child = 'Child',
    Teenager = 'Teenager',
    YoungAdult = 'Young Adult',
    Adult = 'Adult',
    Senior = 'Senior',
}
