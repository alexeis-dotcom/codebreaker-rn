import { Game as ApiGame, Guess as ApiGuess } from "../services/api";
import { Guess, GameInfo } from "../types/game";

export const convertApiGuessToGuess = (apiGuess: ApiGuess): Guess => {
  const guessDigits = apiGuess.guess.split('').map(Number);
  return {
    id: apiGuess.id,
    guess: guessDigits,
    wellPlaced: apiGuess.well_placed,
    misplaced: apiGuess.misplaced,
  };
};

export const convertApiGameToGame = (apiGame: ApiGame): GameInfo => {
  return {
    id: apiGame.id,
    code: apiGame.code.split('').map(Number),
    maxAttempts: apiGame.max_attempts,
    remainingAttempts: apiGame.remaining_attempts,
    isSolved: apiGame.is_solved,
    attemptsUsed: apiGame.attempts_used,
  };
};
