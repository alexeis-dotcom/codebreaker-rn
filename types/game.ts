export interface Guess {
  id: number;
  guess: number[];
  wellPlaced: number;
  misplaced: number;
}

export interface GameInfo {
  id: number;
  maxAttempts: number;
  remainingAttempts: number;
  isSolved: boolean;
  attemptsUsed: number;
}
