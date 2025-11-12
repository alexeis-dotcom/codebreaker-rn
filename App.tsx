import React, { useEffect, useState } from 'react';
import { StyleSheet, View, ActivityIndicator, Text } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import SetupScreen from './screens/SetupScreen';
import TransitionScreen from './screens/TransitionScreen';
import GuessingScreen from './screens/GuessingScreen';
import GameOverScreen from './screens/GameOverScreen';
import { apiService } from './services/api';
import { storageService } from './services/storage';
import { Colors, FontSizes, Spacing } from './constants/theme';
import { Guess, GameInfo } from './types/game';
import { convertApiGuessToGuess, convertApiGameToGame } from './services/mappers';
import Toast, { useToast } from './components/toastConfig';

enum GamePhase {
  Setup = 'SETUP',
  Transition = 'TRANSITION',
  Guessing = 'GUESSING',
  GameOver = 'GAME_OVER',
  Loading = 'LOADING',
}

export default function App() {
  const [gamePhase, setGamePhase] = useState<GamePhase>(GamePhase.Loading);
  const [gameInfo, setGameInfo] = useState<GameInfo | null>(null);
  const [guesses, setGuesses] = useState<Guess[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { showErrorToast } = useToast();

  useEffect(() => {
    const restoreGame = async () => {
      let shouldResetLoading = false;
      setError(null);

      try {
        const storedGameId = await storageService.getGameId();
        if (!storedGameId) {
          setGamePhase(GamePhase.Setup);
          setLoading(false);
          return;
        }

        shouldResetLoading = true;
        setLoading(true);

        const [game, historyResponse] = await Promise.all([
          apiService.getGame(storedGameId),
          apiService.getHistory(storedGameId),
        ]);

        const restoredGameInfo = convertApiGameToGame(game);
        const restoredGuesses = historyResponse.history.map(convertApiGuessToGuess);

        setGameInfo(restoredGameInfo);
        setGuesses(restoredGuesses);

        if (restoredGameInfo.isSolved || restoredGameInfo.remainingAttempts === 0) {
          setGamePhase(GamePhase.GameOver);
          await storageService.removeGameId();
        } else {
          setGamePhase(GamePhase.Guessing);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to restore game');
        console.error('Error restoring game:', err);
        await storageService.removeGameId();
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
      await storageService.saveGameId(gameInfoData.id);
      setGameInfo(gameInfoData);
      setGamePhase(GamePhase.Transition);
    } catch (err) {
      console.error('Error creating game:', err);
      showErrorToast('Unable to create game');
    }
  };

  const handleStartGuessing = async () => {
    if (!gameInfo) return;
    try {
      const historyResponse = await apiService.getHistory(gameInfo.id);
      const convertedGuesses = historyResponse.history.map(convertApiGuessToGuess);
      setGuesses(convertedGuesses);
      setGamePhase(GamePhase.Guessing);
    } catch (err) {
      console.error('Error loading history:', err);
      showErrorToast('Unable to load history');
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
        await storageService.removeGameId();
        setGamePhase(GamePhase.GameOver);
      }
    } catch (err) {
      console.error('Error submitting guess:', err);
      showErrorToast('Unable to submit guess', err instanceof Error ? err.message : undefined);
    }
  };

  const handlePlayAgain = async () => {
    await storageService.removeGameId();
    setGamePhase(GamePhase.Setup);
    setGameInfo(null);
    setGuesses([]);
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

    if (gamePhase === GamePhase.Setup) {
      return <SetupScreen onCodeSet={handleCodeSet} loading={loading} />;
    }

    if (gamePhase === GamePhase.Transition) {
      return <TransitionScreen onStartGuessing={handleStartGuessing} />;
    }

    if (gameInfo && gamePhase === GamePhase.Guessing) {
      return (
        <GuessingScreen
          guesses={guesses}
          remainingAttempts={gameInfo.remainingAttempts}
          onSubmitGuess={handleSubmitGuess}
          loading={loading}
        />
      );
    }

    if (gameInfo && gamePhase === GamePhase.GameOver) {
      return (
        <GameOverScreen
          isVictory={gameInfo.isSolved}
          secretCode={gameInfo.code}
          onPlayAgain={handlePlayAgain}
        />
      );
    }

    return null;
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={[styles.container, { backgroundColor: getBackgroundColor() }]} edges={['top', 'bottom']}>
        <View style={styles.content}>{renderScreen()}</View>
        <Toast />
      </SafeAreaView>
    </SafeAreaProvider>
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
