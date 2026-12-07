import {
  CssBaseline,
  createTheme,
  GlobalStyles,
  ThemeProvider,
} from '@mui/material';
import type React from 'react';
import { StatTrackerApp } from '@/pages/StatTrackerApp';

const theme = createTheme({
  palette: {
    mode: 'light',
  },
});

export const App: React.FC = () => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <GlobalStyles
        styles={{
          'html, body, #root': {
            margin: 0,
            padding: 0,
            width: '100%',
            maxWidth: 'none',
            minHeight: '100vh',
          },
        }}
      />
      <StatTrackerApp />
    </ThemeProvider>
  );
};

export default App;
