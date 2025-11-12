// API Configuration
const API_BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL || 'http://localhost:8080/';

// API Typesn
export interface CodeRequest {
  code: string;
}

export interface Game {
  code: string;
  id: number;
  attempts_used: number;
  max_attempts: number;
  remaining_attempts: number;
  is_solved: boolean;
  created_at: string;
}

export interface Guess {
  id: number;
  game_id: number;
  guess: string;
  well_placed: number;
  misplaced: number;
  created_at: string;
}

export interface GuessResponse {
  game: Game;
  guess: Guess;
}

export interface GuessHistoryResponse {
  game: Game;
  history: Guess[];
}

// API Service
class ApiService {
  private baseUrl: string;

  constructor(baseUrl: string = API_BASE_URL) {
    this.baseUrl = baseUrl;
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    const config: RequestInit = {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    };

    try {
      const response = await fetch(url, config);
      if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
      }
      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  async createGame(code: number[]): Promise<Game> {
    const codeString = code.join('');
    return this.request<Game>('/api/games/', {
      method: 'POST',
      body: JSON.stringify({ code: codeString }),
    });
  }

  async getGame(gameId: number): Promise<Game> {
    return this.request<Game>(`/api/games/${gameId}/`);
  }

  async submitGuess(gameId: number, guess: number[]): Promise<GuessResponse> {
    const guessString = guess.join('');
    return this.request<GuessResponse>(`/api/games/${gameId}/guess/`, {
      method: 'POST',
      body: JSON.stringify({ guess: guessString }),
    });
  }

  async getHistory(gameId: number): Promise<GuessHistoryResponse> {
    return this.request<GuessHistoryResponse>(`/api/games/${gameId}/history/`);
  }
}

export const apiService = new ApiService();
