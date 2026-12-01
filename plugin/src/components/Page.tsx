import { useEffect, useRef, type ReactNode } from 'react';
import { useSession } from 'src/session/useSession';

// Reports the content height to Keephub so the iframe grows and shrinks with it.
export default function Page({ children }: { children: ReactNode }) {
  const { bridge } = useSession();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !bridge || typeof ResizeObserver === 'undefined') return;
    const report = () => bridge.setIframeHeight(Math.ceil(el.getBoundingClientRect().height));
    report();
    const observer = new ResizeObserver(report);
    observer.observe(el);
    return () => observer.disconnect();
  }, [bridge]);

  return <div ref={ref}>{children}</div>;
}
