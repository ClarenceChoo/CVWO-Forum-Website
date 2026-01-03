// This file is used to create consistency across the app, design wise.
// used in main.tsx

import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import type { ReactNode } from "react";

type ProvidersProps = {
  children: ReactNode;
};

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
  },
});

export function Providers({ children }: ProvidersProps) {
  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}