import { createTheme } from '@mui/material/styles';

export const DEFAULT_PRIMARY = '#197354';

type Json = Record<string, unknown> | null | undefined;

const asColor = (value: unknown) => (typeof value === 'string' && value ? value : undefined);

export function primaryColor(themeConfig: Json): string {
  const palette = themeConfig?.palette as { primary?: { main?: unknown } } | undefined;
  const colors = themeConfig?.colors as { primary?: unknown } | undefined;
  return (
    asColor(palette?.primary?.main) ??
    asColor(colors?.primary) ??
    asColor(themeConfig?.primaryColor) ??
    DEFAULT_PRIMARY
  );
}

export function createKeephubTheme(themeConfig: Json) {
  return createTheme({ palette: { primary: { main: primaryColor(themeConfig) } } });
}
