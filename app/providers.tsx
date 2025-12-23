'use client';

import React from 'react';
import { BaseProvider, LightTheme } from 'baseui';
import { Provider as StyletronProvider } from 'styletron-react';
import { useServerInsertedHTML } from 'next/navigation';
import { styletron } from '@/lib/styletron';
import { SessionProvider } from 'next-auth/react';

const theme = {
  ...LightTheme,
  colors: {
    ...LightTheme.colors,
    primary: '#4B2C5E', // Deep Plum
    accent: '#D2691E', // Terracotta
    background: '#FDFCF8', // Soft Parchment
  },
  typography: {
    ...LightTheme.typography,
    primaryFontFamily: 'var(--font-inter)',
  },
};

export default function Providers({ children }: { children: React.ReactNode }) {
  useServerInsertedHTML(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const styletronServer = styletron as any;
    const styles = styletronServer.getStylesheets() || [];
    styletronServer.stylesheets = [];
    return (
      <>
        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
        {styles.map((sheet: any, i: number) => (
          <style
            className="_styletron_hydrate_"
            dangerouslySetInnerHTML={{ __html: sheet.css }}
            media={sheet.attrs.media}
            data-hydrate={sheet.attrs['data-hydrate']}
            key={i}
          />
        ))}
      </>
    );
  });

  return (
    <SessionProvider>
      <StyletronProvider value={styletron}>
        <BaseProvider theme={theme}>
          {children}
        </BaseProvider>
      </StyletronProvider>
    </SessionProvider>
  );
}
