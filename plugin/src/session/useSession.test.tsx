import type { ReactNode } from 'react';
import { renderHook } from '@testing-library/react';
import { KeephubContext, type KeephubContextValue } from '@retailintouch/keephub-plugin-bridge';
import { describe, expect, it } from 'vitest';
import { useSession } from 'src/session/useSession';

const b64 = (value: object) => btoa(JSON.stringify(value)).replace(/=+$/, '');
const jwt = (impersonated: boolean) => `${b64({ alg: 'none' })}.${b64({ userData: { impersonated } })}.sig`;

function session(value: Record<string, unknown>) {
  const wrapper = ({ children }: { children: ReactNode }) => (
    <KeephubContext.Provider value={value as unknown as KeephubContextValue}>{children}</KeephubContext.Provider>
  );
  return renderHook(() => useSession(), { wrapper }).result.current;
}

describe('useSession', () => {
  it.each([{}, '', undefined])('is not in Keephub when the token is %j', (token) => {
    const s = session({ user: { preferredLanguage: 'nl' }, jwtPluginToken: token });
    expect(s.inKeephub).toBe(false);
    expect(s.token).toBe('');
  });

  it('survives an undefined user', () => {
    const s = session({ user: undefined, jwtPluginToken: jwt(false) });
    expect(s.inKeephub).toBe(true);
    expect(s.language).toBe('en');
    expect(s.orgunits).toEqual([]);
  });

  it('uses the preferred language, falling back to en', () => {
    expect(session({ user: { preferredLanguage: 'nl' }, jwtPluginToken: jwt(false) }).language).toBe('nl');
    expect(session({ user: {}, jwtPluginToken: jwt(false) }).language).toBe('en');
  });

  it('detects an impersonated token', () => {
    expect(session({ user: {}, jwtPluginToken: jwt(true) }).impersonated).toBe(true);
  });

  it('never crashes on a non-array org chart from the host', () => {
    const token = jwt(false);
    expect(session({ user: {}, jwtPluginToken: token, orgunits: {} }).orgunits).toEqual([]);
    expect(session({ user: {}, jwtPluginToken: token, orgunits: [{ code: '1001' }, '1002', null] }).orgunits).toEqual([
      '1001',
      '1002',
    ]);
  });
});
