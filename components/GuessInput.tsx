import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import DigitBox, { DigitBoxSize } from './DigitBox';
import { Colors, Spacing, BorderRadius, FontSizes } from '../constants/theme';

export interface GuessInputProps {
  code: (number | null)[];
  onCodeChange: (code: (number | null)[]) => void;
  onSubmit?: () => void;
  submitDisabled?: boolean;
  submitLabel?: string;
}

const GuessInput: React.FC<GuessInputProps> = ({
  code,
  onCodeChange,
  onSubmit,
  submitDisabled = false,
  submitLabel = 'Submit',
}) => {
  const handleNumberPress = (num: number) => {
    const newCode = [...code];
    const emptyIndex = newCode.findIndex((val) => val === null);
    if (emptyIndex !== -1) {
      newCode[emptyIndex] = num;
      onCodeChange(newCode);
    }
  };

  const handleClear = () => {
    onCodeChange([null, null, null, null]);
  };

  const handleBackspace = () => {
    const newCode = [...code];
    for (let i = newCode.length - 1; i >= 0; i--) {
      if (newCode[i] !== null) {
        newCode[i] = null;
        break;
      }
    }
    onCodeChange(newCode);
  };

  const isCodeFull = code.every((val) => val !== null);
  const isCodeEmpty = code.every((val) => val === null);

  return (
    <View style={styles.container}>
      <View style={styles.codeContainer}>
        {code.map((digit, index) => (
          <DigitBox key={index} digit={digit !== null ? digit : ''} size={DigitBoxSize.Large} />
        ))}
      </View>
      <View style={styles.keypadContainer}>
        <View style={styles.numberKeypad}>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => {
            const isDisabled = isCodeFull;
            return (
              <Pressable
                key={num}
                style={({ pressed }) => [
                  styles.key,
                  pressed && styles.pressed,
                  isDisabled && styles.disabledKey,
                ]}
                onPress={() => handleNumberPress(num)}
                disabled={isDisabled}
                role="button"
              >
                <Text style={[styles.keyText, isDisabled && styles.disabledKeyText]}>{num}</Text>
              </Pressable>
            );
          })}
        </View>
        <View style={styles.actionButtonsColumn}>
          <Pressable
            style={({ pressed }) => [
              styles.actionKey,
              isCodeEmpty && styles.disabledKey,
              pressed && !isCodeEmpty && styles.pressed,
            ]}
            onPress={handleClear}
            disabled={isCodeEmpty}
            role="button"
          >
            <Text style={[styles.actionKeyText, isCodeEmpty && styles.disabledKeyText]}>Clear</Text>
          </Pressable>
          <Pressable
            style={({ pressed }) => [
              styles.actionKey,
              isCodeEmpty && styles.disabledKey,
              pressed && !isCodeEmpty && styles.pressed,
            ]}
            onPress={handleBackspace}
            disabled={isCodeEmpty}
            role="button"
          >
            <Text style={[styles.actionKeyText, isCodeEmpty && styles.disabledKeyText]}>Back</Text>
          </Pressable>
          {onSubmit && (
            <Pressable
              style={({ pressed }) => [
                styles.submitKey,
                submitDisabled && styles.disabledSubmitKey,
                pressed && styles.pressed,
              ]}
              onPress={onSubmit}
              disabled={submitDisabled}
              role="button"
            >
              <Text style={styles.submitKeyText}>{submitLabel}</Text>
            </Pressable>
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignItems: 'center',
  },
  codeContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: Spacing.md,
    gap: Spacing.xs,
  },
  keypadContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-start',
    gap: Spacing.md,
  },
  numberKeypad: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    width: 192, // 3 columns * 60px + 2 gaps * 6px
    gap: 6,
  },
  actionButtonsColumn: {
    flexDirection: 'column',
    gap: 6,
  },
  key: {
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: BorderRadius.round,
  },
  keyText: {
    fontSize: FontSizes.lg,
    color: Colors.textLight,
  },
  pressed: {
    backgroundColor: Colors.pressed,
    transform: [{ scale: 0.95 }],
  },
  disabledKey: {
    opacity: 0.5,
  },
  disabledKeyText: {
    color: Colors.textTertiary,
  },
  actionKey: {
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: BorderRadius.round,
  },
  actionKeyText: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
    color: Colors.textLight,
  },
  submitKey: {
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.primary,
    borderWidth: 1,
    borderColor: Colors.primary,
    borderRadius: BorderRadius.round,
  },
  disabledSubmitKey: {
    backgroundColor: Colors.secondary,
    borderColor: Colors.secondary,
    opacity: 0.7,
  },
  submitKeyText: {
    fontSize: FontSizes.sm,
    fontWeight: 'bold',
    color: Colors.white,
  },
});

export default GuessInput;
