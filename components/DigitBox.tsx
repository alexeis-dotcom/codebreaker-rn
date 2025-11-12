import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Colors, BorderRadius, FontSizes } from '../constants/theme';

export enum DigitBoxSize {
  Small = 'small',
  Medium = 'medium',
  Large = 'large',
}

export enum DigitBoxVariant {
  Default = 'default',
  Highlighted = 'highlighted',
  Correct = 'correct',
  Wrong = 'wrong',
}

export interface DigitBoxProps {
  digit: number | string;
  size?: DigitBoxSize;
  variant?: DigitBoxVariant;
  style?: ViewStyle;
}

const DigitBox: React.FC<DigitBoxProps> = ({
  digit,
  size = DigitBoxSize.Medium,
  variant = DigitBoxVariant.Default,
  style,
}) => {
  const sizeStyles = {
    [DigitBoxSize.Small]: { width: 40, height: 40, fontSize: FontSizes.lg },
    [DigitBoxSize.Medium]: { width: 50, height: 50, fontSize: FontSizes.xl },
    [DigitBoxSize.Large]: { width: 60, height: 60, fontSize: FontSizes.xxl },
  };

  const currentSize = sizeStyles[size];

  const getVariantStyle = () => {
    switch (variant) {
      case DigitBoxVariant.Correct:
        return styles.correct;
      case DigitBoxVariant.Wrong:
        return styles.wrong;
      case DigitBoxVariant.Highlighted:
        return styles.highlighted;
      default:
        return null;
    }
  };

  return (
    <View
      style={[
        styles.digitBox,
        {
          width: currentSize.width,
          height: currentSize.height,
        },
        getVariantStyle(),
        style,
      ]}
    >
      <Text
        style={[
          variant === DigitBoxVariant.Correct || variant === DigitBoxVariant.Wrong
            ? styles.digitTextColored
            : styles.digitText,
          { fontSize: currentSize.fontSize },
        ]}
      >
        {digit}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  digitBox: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.sm,
    borderWidth: 2,
    borderColor: Colors.border,
  },
  highlighted: {
    borderColor: Colors.primary,
  },
  correct: {
    backgroundColor: Colors.success,
    borderColor: Colors.success,
  },
  wrong: {
    backgroundColor: Colors.error,
    borderColor: Colors.error,
  },
  digitText: {
    fontWeight: 'bold',
    color: Colors.text,
  },
  digitTextColored: {
    fontWeight: 'bold',
    color: Colors.white,
  },
});

export default DigitBox;
