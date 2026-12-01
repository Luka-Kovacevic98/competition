import type { ReactNode } from 'react';
import { act, render, screen } from '@testing-library/react';
import { KeephubContext, type KeephubContextValue } from '@retailintouch/keephub-plugin-bridge';
import { afterEach, describe, expect, it, vi } from 'vitest';
import HostLoading, { HOST_TIMEOUT_MS } from 'src/components/HostLoading';
import OutsideKeephub from 'src/components/OutsideKeephub';
import Page from 'src/components/Page';

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('HostLoading', () => {
  it('offers a reload only after the host stays silent for 10 seconds', () => {
    vi.useFakeTimers();
    render(<HostLoading />);
    expect(screen.queryByRole('button', { name: 'Reload' })).toBeNull();
    act(() => {
      vi.advanceTimersByTime(HOST_TIMEOUT_MS);
    });
    expect(screen.getByRole('button', { name: 'Reload' })).toBeInTheDocument();
  });
});

describe('OutsideKeephub', () => {
  it('explains that the plugin needs Keephub', () => {
    render(<OutsideKeephub />);
    expect(screen.getByText('This plugin only works inside Keephub')).toBeInTheDocument();
  });
});

describe('Page', () => {
  it('reports the content height on mount and when it changes', () => {
    let notify: () => void = () => {};
    vi.stubGlobal(
      'ResizeObserver',
      class {
        constructor(cb: () => void) {
          notify = cb;
        }
        observe() {}
        disconnect() {}
      },
    );
    let height = 400;
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(
      () => ({ height }) as DOMRect,
    );
    const setIframeHeight = vi.fn();
    const value = { user: undefined, bridge: { setIframeHeight } } as KeephubContextValue;
    const wrapper = ({ children }: { children: ReactNode }) => (
      <KeephubContext.Provider value={value}>{children}</KeephubContext.Provider>
    );

    render(<Page>content</Page>, { wrapper });
    expect(setIframeHeight).toHaveBeenLastCalledWith(400);
    height = 900;
    notify();
    expect(setIframeHeight).toHaveBeenLastCalledWith(900);
  });
});
