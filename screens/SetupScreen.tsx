import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import GuessInput from '../components/GuessInput';
import { Colors, Spacing } from '../constants/theme';

interface SetupScreenProps {
  onCodeSet: (code: number[]) => void;
  loading?: boolean;
}

const SetupScreen: React.FC<SetupScreenProps> = ({ onCodeSet, loading = false }) => {
  const [code, setCode] = React.useState<(number | null)[]>([null, null, null, null]);

  const isCodeComplete = code.every((digit) => digit !== null);

  const handleSetCode = () => {
    if (isCodeComplete) {
      onCodeSet(code as number[]);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Codemaker: Set Your Secret Code</Text>
      <Text style={styles.instructions}>
        Player 2, look away! Enter a 4-digit code using numbers 1-9.
      </Text>
      <GuessInput
        code={code}
        onCodeChange={setCode}
        onSubmit={handleSetCode}
        submitDisabled={!isCodeComplete || loading}
        submitLabel="Submit"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
    padding: Spacing.lg,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: Spacing.md,
    textAlign: 'center',
  },
  instructions: {
    fontSize: 18,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: Spacing.xl,
    paddingHorizontal: Spacing.lg,
  },
});

export default SetupScreen;
