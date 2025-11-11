import React from 'react';
import { View, StyleSheet } from 'react-native';
import GuessInput from '../components/GuessInput';
import GuessHistory from '../components/GuessHistory';
import { Colors, Spacing } from '../constants/theme';
import { Guess } from '../types/game';

interface GuessingScreenProps {
  guesses: Guess[];
  onSubmitGuess: (guess: number[]) => void;
  loading?: boolean;
  remainingAttempts: number;
}

const GuessingScreen: React.FC<GuessingScreenProps> = ({
  guesses,
  onSubmitGuess,
  loading = false,
  remainingAttempts,
}) => {
  const [currentGuess, setCurrentGuess] = React.useState<(number | null)[]>([
    null,
    null,
    null,
    null,
  ]);

  const isGuessComplete = currentGuess.every((digit) => digit !== null);

  const handleSubmit = () => {
    if (isGuessComplete) {
      onSubmitGuess(currentGuess as number[]);
      setCurrentGuess([null, null, null, null]);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.historyContainer}>
        <GuessHistory guesses={guesses} remainingAttempts={remainingAttempts} />
      </View>
      <View style={styles.bottomContainer}>
        <View style={styles.inputContainer}>
          <GuessInput
            code={currentGuess}
            onCodeChange={setCurrentGuess}
            onSubmit={handleSubmit}
            submitDisabled={!isGuessComplete || loading}
            submitLabel="Submit"
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  historyContainer: {
    flex: 1,
    paddingTop: Spacing.sm,
  },
  bottomContainer: {
    paddingBottom: Spacing.lg,
    paddingHorizontal: Spacing.md,
  },
  inputContainer: {
    alignItems: 'center',
  },
});

export default GuessingScreen;
