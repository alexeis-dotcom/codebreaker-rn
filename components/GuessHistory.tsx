import React, { useRef, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, Animated } from 'react-native';
import { Colors, Spacing, BorderRadius, FontSizes } from '../constants/theme';
import { Guess } from '../types/game';

interface GuessHistoryProps {
  guesses: Guess[];
  remainingAttempts: number;
}

interface GuessItemProps {
  item: Guess;
  index: number;
}

const GuessItem: React.FC<GuessItemProps> = ({ item, index }) => {
  const opacity = React.useState(() => new Animated.Value(0))[0];
  const translateY = React.useState(() => new Animated.Value(20))[0];

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 300,
        delay: index * 50,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 300,
        delay: index * 50,
        useNativeDriver: true,
      }),
    ]).start();
  }, [index, opacity, translateY]);

  return (
    <Animated.View
      style={[
        styles.guessItem,
        {
          opacity,
          transform: [{ translateY }],
        },
      ]}
    >
      <View style={styles.guessHeader}>
        <Text style={styles.guessNumber}>#{index + 1}</Text>
        <View style={styles.guessDigits}>
          {item.guess.map((digit: number, idx: number) => (
            <Text key={idx} style={styles.guessDigit}>
              {digit}
            </Text>
          ))}
        </View>
        <View style={styles.resultBadgesWrapper}>
          <View style={[styles.resultBadge, styles.wellPlacedBadge]}>
            <Text style={styles.resultBadgeText}>✓ {item.wellPlaced}</Text>
          </View>
          <View style={[styles.resultBadge, styles.misplacedBadge]}>
            <Text style={styles.resultBadgeText}>○ {item.misplaced}</Text>
          </View>
        </View>
      </View>
    </Animated.View>
  );
};

const GuessHistory: React.FC<GuessHistoryProps> = ({ guesses, remainingAttempts }) => {
  const flatListRef = useRef<FlatList>(null);
  const previousGuessesLengthRef = useRef<number>(guesses.length);

  useEffect(() => {
    // Scroll to end when a new guess is added
    if (guesses.length > previousGuessesLengthRef.current && guesses.length > 0) {
      // Use setTimeout to ensure the new item is rendered before scrolling
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
    previousGuessesLengthRef.current = guesses.length;
  }, [guesses.length]);

  if (guesses.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>Make your first guess!</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>History</Text>
        <Text style={styles.attemptsText}>Attempts left: {remainingAttempts}</Text>
      </View>
      <FlatList
        ref={flatListRef}
        data={guesses}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={true}
        renderItem={({ item, index }) => <GuessItem item={item} index={index} />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: Spacing.sm,
  },
  header: {
    paddingHorizontal: Spacing.sm,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.xs,
  },
  title: {
    fontSize: FontSizes.lg,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  attemptsText: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
  },
  emptyText: {
    fontSize: FontSizes.sm,
    color: Colors.textTertiary,
    textAlign: 'center',
  },
  listContent: {
    paddingBottom: Spacing.md,
    paddingTop: Spacing.xs,
  },
  guessItem: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    marginVertical: 2,
    alignItems: 'center',
  },
  guessHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    width: '100%',
  },
  guessNumber: {
    fontSize: FontSizes.xs,
    fontWeight: '600',
    color: Colors.textSecondary,
    minWidth: 24,
  },
  guessDigits: {
    flexDirection: 'row',
    gap: Spacing.sm,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  guessDigit: {
    fontSize: FontSizes.xl,
    fontWeight: 'bold',
    color: Colors.text,
  },
  resultBadgesWrapper: {
    flexDirection: 'row',
    gap: Spacing.xs,
  },
  resultBadge: {
    width: 104, // 2 * 50px (DigitBox Medium) + 4px (gap)
    paddingVertical: 2,
    paddingHorizontal: Spacing.xs,
    borderRadius: BorderRadius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  wellPlacedBadge: {
    backgroundColor: Colors.success,
  },
  misplacedBadge: {
    backgroundColor: Colors.warning,
  },
  resultBadgeText: {
    color: Colors.white,
    fontSize: FontSizes.sm,
    fontWeight: 'bold',
  },
});

export default GuessHistory;
