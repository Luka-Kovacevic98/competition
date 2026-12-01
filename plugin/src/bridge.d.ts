declare module '@retailintouch/keephub-plugin-bridge' {
  import type { Context, ComponentType, ReactNode } from 'react';

  export interface KeephubBridge {
    setIframeHeight(height: number): void;
  }

  export interface KeephubContextValue {
    bridge?: KeephubBridge;
    user: { preferredLanguage?: string; orgunits?: string[]; [key: string]: unknown } | undefined;
    userGroups?: unknown;
    languages?: unknown;
    orgunits?: unknown;
    jwtPluginToken?: unknown;
    themeConfig?: Record<string, unknown> | null;
  }

  export const KeephubContext: Context<KeephubContextValue>;
  export const KeephubProvider: ComponentType<{
    children?: ReactNode;
    onBeforeLift?: (data: unknown) => void | Promise<void>;
  }>;
  export function useKeephub(): Omit<KeephubContextValue, 'jwtPluginToken'>;
}
