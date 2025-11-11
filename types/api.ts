import { Guess } from './game';

export interface ApiGame {
  id: number;
  attempts_used: number;
  max_attempts: number;
  remaining_attempts: number;
  is_solved: boolean;
  created_at: string;
}

export interface ApiGuess {
  id: number;
  game_id: number;
  guess: string;
  well_placed: number;
  misplaced: number;
  created_at: string;
}

// Helper functions to convert API types to app types
export const convertApiGuessToGuess = (apiGuess: ApiGuess): Guess => {
  const guessDigits = apiGuess.guess.split('').map(Number);
  return {
    id: apiGuess.id,
    guess: guessDigits,
    wellPlaced: apiGuess.well_placed,
    misplaced: apiGuess.misplaced,
  };
};

export const convertApiGameToGame = (apiGame: ApiGame) => {
  return {
    id: apiGame.id,
    maxAttempts: apiGame.max_attempts,
    remainingAttempts: apiGame.remaining_attempts,
    isSolved: apiGame.is_solved,
    attemptsUsed: apiGame.attempts_used,
  };
};
