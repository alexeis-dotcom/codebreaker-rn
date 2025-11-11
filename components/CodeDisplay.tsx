import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import DigitBox from './DigitBox';
import { Colors, Spacing, FontSizes } from '../constants/theme';
import { DigitBoxSize, DigitBoxVariant } from '../types/components';

interface CodeDisplayProps {
  code: number[];
  label?: string;
  size?: DigitBoxSize;
  variant?: DigitBoxVariant;
}

const CodeDisplay: React.FC<CodeDisplayProps> = ({
  code,
  label,
  size = DigitBoxSize.Medium,
  variant = DigitBoxVariant.Highlighted,
}) => {
  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View style={styles.codeDisplay}>
        {code.map((digit, index) => (
          <DigitBox key={index} digit={digit} size={size} variant={variant} />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  label: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    marginBottom: Spacing.md,
  },
  codeDisplay: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
});

export default CodeDisplay;
