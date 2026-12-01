import { useEffect, useState } from 'react';
import { Button, CircularProgress } from '@mui/material';

export const HOST_TIMEOUT_MS = 10_000;

export default function HostLoading() {
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setSlow(true), HOST_TIMEOUT_MS);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="loading">
      {slow ? (
        <>
          <p>Keephub is not answering.</p>
          <Button variant="contained" onClick={() => window.location.reload()}>
            Reload
          </Button>
        </>
      ) : (
        <CircularProgress size={28} />
      )}
    </div>
  );
}
