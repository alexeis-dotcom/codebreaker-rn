import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Button from '../components/Button';
import Card from '../components/Card';
import { Colors, Spacing, FontSizes } from '../constants/theme';

interface TransitionScreenProps {
  onStartGuessing: () => void;
}

const TransitionScreen: React.FC<TransitionScreenProps> = ({ onStartGuessing }) => {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <Text style={styles.icon}>🔒</Text>
        </View>
        <Card style={styles.card}>
          <Text style={styles.title}>Code Set!</Text>
          <Text style={styles.message}>
            The secret code has been set. Pass the device to the Guesser to start playing.
          </Text>
        </Card>
        <Button title="Start Guessing" onPress={onStartGuessing} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundAlt,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.lg,
  },
  content: {
    width: '100%',
    maxWidth: 400,
    alignItems: 'center',
  },
  iconContainer: {
    marginBottom: Spacing.xl,
  },
  icon: {
    fontSize: 80,
  },
  card: {
    marginBottom: Spacing.xxl,
  },
  title: {
    fontSize: FontSizes.xxl,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: Spacing.md,
    textAlign: 'center',
  },
  message: {
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  },
});

export default TransitionScreen;
