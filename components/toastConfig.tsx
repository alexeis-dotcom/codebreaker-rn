import React, { useCallback } from 'react';
import RNToast, { BaseToast, ErrorToast, ToastConfig } from 'react-native-toast-message';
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

const toastConfig: ToastConfig = {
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

const Toast = () => <RNToast config={toastConfig} />

export const useToast = () => {
  const showToast = useCallback((type: 'success' | 'error', title: string, message?: string) => {
      RNToast.show({
        type,
        text1: title,
        text2: message,
        topOffset: 60,
      });
    }, []);

  const showErrorToast = useCallback((title: string, message?: string) => {
    showToast('error', title, message);
  }, [showToast]);

  const showSuccessToast = useCallback((title: string, message?: string) => {
    showToast('success', title, message);
  }, [showToast]);
  

  return {
    showErrorToast,
    showSuccessToast,
  }
}

export default Toast;
