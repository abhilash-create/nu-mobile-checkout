import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { Box } from '@mui/material';

import theme from './theme';
import CheckoutPage from './pages/CheckoutPage';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';

/**
 * App – root application shell.
 *
 * Responsibilities
 * ────────────────
 *  • ThemeProvider + CssBaseline
 *  • Renders Header (authenticated-user display) + Footer
 *  • Owns `user` state — updated when CheckoutPage Step 1 completes,
 *    so the Header can display the user's name immediately after sign-in
 *
 * Navigation
 * ──────────
 *  All checkout steps (1 Account + 2 Owner) live on a single CheckoutPage.
 *  To add Steps 3/4 (SIM selection / Payment), add a `page` state here
 *  and switch between route components.
 */
function App() {
  const [user, setUser] = useState(null);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header pageTitle="Checkout" user={user} />
      <Box sx={{ flex: 1 }}>
        <CheckoutPage
          onAuthComplete={({ email }) => setUser({ email })}
        />
      </Box>
      <Footer />
    </Box>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  </React.StrictMode>
);
