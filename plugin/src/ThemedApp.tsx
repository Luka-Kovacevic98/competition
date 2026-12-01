import { useMemo } from 'react';
import { StyledEngineProvider, ThemeProvider } from '@mui/material/styles';
import OutsideKeephub from 'src/components/OutsideKeephub';
import { createDataSource } from 'src/data';
import { createKeephubTheme, primaryColor } from 'src/lib/theme';
import Plugin from 'src/Plugin';
import { useSession } from 'src/session/useSession';

export default function ThemedApp() {
  const { themeConfig, token, inKeephub, language, orgunits, impersonated } = useSession();
  const theme = useMemo(() => createKeephubTheme(themeConfig), [themeConfig]);
  const dataSource = useMemo(() => createDataSource(() => token), [token]);

  if (!inKeephub) return <OutsideKeephub />;

  return (
    <StyledEngineProvider injectFirst>
      <ThemeProvider theme={theme}>
        <div className="app" style={{ '--green': primaryColor(themeConfig) } as React.CSSProperties}>
          {impersonated ? (
            <div className="impersonation">Competition data is not available while impersonating a user.</div>
          ) : (
            <Plugin dataSource={dataSource} language={language} orgunits={orgunits} />
          )}
        </div>
      </ThemeProvider>
    </StyledEngineProvider>
  );
}
