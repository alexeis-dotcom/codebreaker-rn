declare module 'react-native-toast-message' {
  import { ComponentType } from 'react';

  export interface ToastShowParams {
    type?: string;
    text1?: string;
    text2?: string;
    topOffset?: number;
  }

  export interface ToastProps {
    config?: ToastConfig;
    topOffset?: number;
    bottomOffset?: number;
  }

  export type ToastConfig = Record<string, ComponentType<any>>;

  type ToastComponent = ComponentType<ToastProps> & {
    show(params: ToastShowParams): void;
    hide(): void;
  };

  const Toast: ToastComponent;

  export default Toast;

  export const BaseToast: ComponentType<any>;
  export const ErrorToast: ComponentType<any>;
}

