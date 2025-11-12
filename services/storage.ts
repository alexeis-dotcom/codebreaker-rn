import AsyncStorage from '@react-native-async-storage/async-storage';

const CURRENT_GAME_ID_STORAGE_KEY = 'CURRENT_GAME_ID';

class StorageService {
  /**
   * Get the stored game ID
   * @returns The game ID as a number, or null if not found or invalid
   */
  async getGameId(): Promise<number | null> {
    try {
      const storedGameId = await AsyncStorage.getItem(CURRENT_GAME_ID_STORAGE_KEY);
      if (!storedGameId) {
        return null;
      }

      const parsedGameId = Number(storedGameId);
      if (Number.isNaN(parsedGameId)) {
        // Invalid data, remove it
        await this.removeGameId();
        return null;
      }

      return parsedGameId;
    } catch (error) {
      console.error('Error getting game ID from storage:', error);
      return null;
    }
  }

  /**
   * Save the game ID to storage
   * @param gameId The game ID to save
   */
  async saveGameId(gameId: number): Promise<void> {
    try {
      await AsyncStorage.setItem(CURRENT_GAME_ID_STORAGE_KEY, gameId.toString());
    } catch (error) {
      console.error('Error saving game ID to storage:', error);
      throw error;
    }
  }

  /**
   * Remove the stored game ID
   */
  async removeGameId(): Promise<void> {
    try {
      await AsyncStorage.removeItem(CURRENT_GAME_ID_STORAGE_KEY);
    } catch (error) {
      console.error('Error removing game ID from storage:', error);
      // Don't throw, as this is often called in cleanup scenarios
    }
  }
}

export const storageService = new StorageService();
