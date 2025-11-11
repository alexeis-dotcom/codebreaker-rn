import React from 'react';
import { BaseToast, ErrorToast, ToastConfig } from 'react-native-toast-message';
import { Colors, FontSizes, Spacing } from '../constants/theme';

const baseContentStyle = {
  paddingHorizontal: Spacing.md,
};

const baseText1Style = {
  fontSize: FontSizes.md,
  fontWeight: '600' as const,
  color: Colors.text,
};

const baseText2Style = {
  fontSize: FontSizes.sm,
  color: Colors.textSecondary,
};

export const toastConfig: ToastConfig = {
  success: (props) => (
    <BaseToast
      {...props}
      style={{ borderLeftColor: Colors.success, borderRadius: 16 }}
      contentContainerStyle={baseContentStyle}
      text1Style={baseText1Style}
      text2Style={baseText2Style}
    />
  ),
  error: (props) => (
    <ErrorToast
      {...props}
      style={{ borderLeftColor: Colors.error, borderRadius: 16 }}
      contentContainerStyle={baseContentStyle}
      text1Style={baseText1Style}
      text2Style={baseText2Style}
    />
  ),
};

