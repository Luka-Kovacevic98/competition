import type { ReactNode } from 'react';
import { KeephubContext } from '@retailintouch/keephub-plugin-bridge';

const b64 = (value: object) => btoa(JSON.stringify(value)).replace(/=+$/, '');

// Stand-in for the KeepHub host, used only with VITE_USE_MOCK=true.
const DEV_VALUE = {
  user: { preferredLanguage: 'en', orgunits: ['1001'] },
  orgunits: ['1001'],
  jwtPluginToken: `${b64({ alg: 'none' })}.${b64({ userData: { impersonated: false } })}.dev`,
  themeConfig: { palette: { primary: { main: '#197354' } } },
};

export function DevKeephubProvider({ children }: { children: ReactNode }) {
  return <KeephubContext.Provider value={DEV_VALUE}>{children}</KeephubContext.Provider>;
}
