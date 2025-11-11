import React, { useEffect, useState } from 'react';
import { StyleSheet, View, SafeAreaView, ActivityIndicator, Text } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Toast from 'react-native-toast-message';
import SetupScreen from './screens/SetupScreen';
import TransitionScreen from './screens/TransitionScreen';
import GuessingScreen from './screens/GuessingScreen';
import GameOverScreen from './screens/GameOverScreen';
import { apiService } from './services/api';
import { Colors, FontSizes, Spacing } from './constants/theme';
import { Guess, GameInfo } from './types/game';
import { convertApiGuessToGuess, convertApiGameToGame } from './types/api';
import { toastConfig } from './components/toastConfig';

enum GamePhase {
  Setup = 'SETUP',
  Transition = 'TRANSITION',
  Guessing = 'GUESSING',
  GameOver = 'GAME_OVER',
  Loading = 'LOADING',
}

const CURRENT_GAME_ID_STORAGE_KEY = 'CURRENT_GAME_ID';

export default function App() {
  const [gamePhase, setGamePhase] = useState<GamePhase>(GamePhase.Loading);
  const [gameInfo, setGameInfo] = useState<GameInfo | null>(null);
  const [secretCode, setSecretCode] = useState<number[]>([]);
  const [guesses, setGuesses] = useState<Guess[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const showErrorToast = (title: string, message?: string) => {
    Toast.show({
      type: 'error',
      text1: title,
      ...(message ? { text2: message } : {}),
      topOffset: 60,
    });
  };

  useEffect(() => {
    const restoreGame = async () => {
      let shouldResetLoading = false;
      setError(null);
      try {
        const storedGameId = await AsyncStorage.getItem(CURRENT_GAME_ID_STORAGE_KEY);
        if (!storedGameId) {
          setGamePhase(GamePhase.Setup);
          setLoading(false);
          return;
        }

        const parsedGameId = Number(storedGameId);
        if (Number.isNaN(parsedGameId)) {
          await AsyncStorage.removeItem(CURRENT_GAME_ID_STORAGE_KEY);
          setGamePhase(GamePhase.Setup);
          setLoading(false);
          return;
        }

        shouldResetLoading = true;
        setLoading(true);

        const [game, historyResponse] = await Promise.all([
          apiService.getGame(parsedGameId),
          apiService.getHistory(parsedGameId),
        ]);

        const restoredGameInfo = convertApiGameToGame(game);
        const restoredGuesses = historyResponse.history.map(convertApiGuessToGuess);

        setGameInfo(restoredGameInfo);
        setGuesses(restoredGuesses);
        setSecretCode(game.code.split('').map(Number));

        if (restoredGameInfo.isSolved || restoredGameInfo.remainingAttempts === 0) {
          setGamePhase(GamePhase.GameOver);
          await AsyncStorage.removeItem(CURRENT_GAME_ID_STORAGE_KEY);
        } else {
          setGamePhase(GamePhase.Guessing);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to restore game');
        console.error('Error restoring game:', err);
        await AsyncStorage.removeItem(CURRENT_GAME_ID_STORAGE_KEY);
      } finally {
        if (shouldResetLoading) {
          setLoading(false);
        }
      }
    };

    restoreGame();
  }, []);

  const handleCodeSet = async (code: number[]) => {
    try {
      const game = await apiService.createGame(code);
      const gameInfoData = convertApiGameToGame(game);
      await AsyncStorage.setItem(CURRENT_GAME_ID_STORAGE_KEY, gameInfoData.id.toString());
      setGameInfo(gameInfoData);
      setSecretCode(code);
      setGamePhase(GamePhase.Transition);
    } catch (err) {
      console.error('Error creating game:', err);
      showErrorToast('Unable to create game', err instanceof Error ? err.message : undefined);
    }
  };

  const handleStartGuessing = async () => {
    if (!gameInfo) return;
    setLoading(true);
    try {
      const historyResponse = await apiService.getHistory(gameInfo.id);
      const convertedGuesses = historyResponse.history.map(convertApiGuessToGuess);
      setGuesses(convertedGuesses);
      setGamePhase(GamePhase.Guessing);
    } catch (err) {
      console.error('Error loading history:', err);
      showErrorToast('Unable to load history', err instanceof Error ? err.message : undefined);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitGuess = async (guess: number[]) => {
    if (!gameInfo) return;
    try {
      const response = await apiService.submitGuess(gameInfo.id, guess);
      const newGuess = convertApiGuessToGuess(response.guess);
      const updatedGame = convertApiGameToGame(response.game);

      setGuesses((prevGuesses) => [...prevGuesses, newGuess]);
      setGameInfo(updatedGame);

      if (updatedGame.isSolved || updatedGame.remainingAttempts === 0) {
        await AsyncStorage.removeItem(CURRENT_GAME_ID_STORAGE_KEY);
        setGamePhase(GamePhase.GameOver);
      }
    } catch (err) {
      console.error('Error submitting guess:', err);
      showErrorToast('Unable to submit guess', err instanceof Error ? err.message : undefined);
    }
  };

  const handlePlayAgain = async () => {
    try {
      await AsyncStorage.removeItem(CURRENT_GAME_ID_STORAGE_KEY);
    } catch (storageError) {
      console.error('Error clearing stored game id:', storageError);
    }
    setGamePhase(GamePhase.Setup);
    setGameInfo(null);
    setSecretCode([]);
    setGuesses([]);
    setError(null);
  };

  const getBackgroundColor = () => {
    switch (gamePhase) {
      case 'TRANSITION':
        return Colors.backgroundAlt;
      default:
        return Colors.background;
    }
  };

  const renderScreen = () => {
    if (loading) {
      return (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={Colors.primary} />
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      );
    }

    if (error && gamePhase === GamePhase.Loading) {
      return (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Error: {error}</Text>
        </View>
      );
    }

    switch (gamePhase) {
      case GamePhase.Setup:
        return <SetupScreen onCodeSet={handleCodeSet} loading={loading} />;
      case GamePhase.Transition:
        return <TransitionScreen onStartGuessing={handleStartGuessing} />;
      case GamePhase.Guessing:
        if (!gameInfo) {
          return null;
        }

        return (
          <GuessingScreen
            guesses={guesses}
            remainingAttempts={gameInfo.remainingAttempts}
            onSubmitGuess={handleSubmitGuess}
            loading={loading}
          />
        );
      case GamePhase.GameOver: {
        if (!gameInfo) {
          return null;
        }

        return (
          <GameOverScreen
            isVictory={gameInfo.isSolved}
            secretCode={secretCode}
            onPlayAgain={handlePlayAgain}
          />
        );
      }
      default:
        return null;
    }
  };

  return (
    <>
      <SafeAreaView style={[styles.container, { backgroundColor: getBackgroundColor() }]}>
        <View style={styles.content}>{renderScreen()}</View>
      </SafeAreaView>
      <Toast config={toastConfig} />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: Spacing.md,
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.lg,
  },
  errorText: {
    fontSize: FontSizes.md,
    color: Colors.error,
    textAlign: 'center',
  },
});
