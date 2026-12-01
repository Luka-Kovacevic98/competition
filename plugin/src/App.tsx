import { useCallback, useState } from 'react';
import { KeephubProvider } from '@retailintouch/keephub-plugin-bridge';
import HostLoading from 'src/components/HostLoading';
import OutsideKeephub from 'src/components/OutsideKeephub';
import { DevKeephubProvider } from 'src/DevKeephubProvider';
import ThemedApp from 'src/ThemedApp';
import { USE_MOCK } from 'src/data';

// KeephubProvider renders nothing until the host has answered, so the loading screen sits beside it.
function HostApp() {
  const [lifted, setLifted] = useState(false);
  const onBeforeLift = useCallback(() => setLifted(true), []);

  return (
    <>
      {!lifted && <HostLoading />}
      <KeephubProvider onBeforeLift={onBeforeLift}>
        <ThemedApp />
      </KeephubProvider>
    </>
  );
}

export default function App() {
  if (USE_MOCK) {
    return (
      <DevKeephubProvider>
        <ThemedApp />
      </DevKeephubProvider>
    );
  }
  if (window.self === window.top) return <OutsideKeephub />;
  return <HostApp />;
}
