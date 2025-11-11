import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Button from '../components/Button';
import CodeDisplay from '../components/CodeDisplay';
import { Colors, FontSizes, Spacing } from '../constants/theme';

interface GameOverScreenProps {
  isVictory: boolean;
  secretCode: number[];
  onPlayAgain: () => void;
}

const GameOverScreen: React.FC<GameOverScreenProps> = ({ isVictory, secretCode, onPlayAgain }) => {
  return (
    <View style={styles.container}>
      <Text style={[styles.title, isVictory ? styles.victoryTitle : styles.defeatTitle]}>
        {isVictory ? '🎉 You Win! 🎉' : '😔 You Lost!'}
      </Text>
      <Text style={styles.subtitle}>
        {isVictory ? 'You cracked the code!' : 'The code was too strong.'}
      </Text>
      <View style={styles.codeContainer}>
        <CodeDisplay code={secretCode} label="The secret code was:" />
      </View>
      <Button title="Play Again" onPress={onPlayAgain} />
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
  subtitle: {
    fontSize: 18,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: Spacing.xl,
  },
  victoryTitle: {
    color: Colors.success,
    fontSize: FontSizes.xxxl,
  },
  defeatTitle: {
    color: Colors.error,
    fontSize: FontSizes.xxxl,
  },
  codeContainer: {
    marginBottom: Spacing.xxl,
  },
});

export default GameOverScreen;
