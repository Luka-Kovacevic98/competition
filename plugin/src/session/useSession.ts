import { useContext } from 'react';
import { KeephubContext, useKeephub, type KeephubBridge } from '@retailintouch/keephub-plugin-bridge';
import { jwtDecode } from 'jwt-decode';

export interface Session {
  inKeephub: boolean;
  user: { preferredLanguage?: string; orgunits?: string[]; [key: string]: unknown } | undefined;
  orgunits: string[];
  token: string;
  language: string;
  impersonated: boolean;
  themeConfig: Record<string, unknown> | null | undefined;
  bridge: KeephubBridge | undefined;
}

interface PluginJwt {
  userData?: { impersonated?: boolean };
}

function isImpersonated(token: string): boolean {
  try {
    return jwtDecode<PluginJwt>(token).userData?.impersonated === true;
  } catch {
    return false;
  }
}

const ORG_ID_KEYS = ['code', 'externalId', '_id', 'id'];

// The host sends the raw org chart; the shape is not documented, so accept strings or id-like objects.
export function toOrgunitIds(value: unknown): string[] {
  const items = Array.isArray(value) ? value : value && typeof value === 'object' ? Object.values(value) : [];
  return items.flatMap((item): string[] => {
    if (typeof item === 'string' && item) return [item];
    if (item && typeof item === 'object') {
      for (const key of ORG_ID_KEYS) {
        const id = (item as Record<string, unknown>)[key];
        if (typeof id === 'string' && id) return [id];
      }
    }
    return [];
  });
}

// The only place that reads the bridge. useKeephub() does not return the token in
// bridge 2.0.1, so it comes from KeephubContext; outside Keephub it is `{}`, not a string.
export function useSession(): Session {
  const { bridge, user, orgunits, themeConfig } = useKeephub();
  const { jwtPluginToken } = useContext(KeephubContext);
  const token = typeof jwtPluginToken === 'string' ? jwtPluginToken : '';
  const ids = toOrgunitIds(orgunits);

  return {
    inKeephub: token !== '',
    user,
    orgunits: ids.length ? ids : toOrgunitIds(user?.orgunits),
    token,
    language: user?.preferredLanguage || 'en',
    impersonated: token !== '' && isImpersonated(token),
    themeConfig,
    bridge,
  };
}
