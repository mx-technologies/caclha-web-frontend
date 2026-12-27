import React from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { store } from './lib/store';
<<<<<<< HEAD
import { ThemeProvider } from './lib/theme';
=======
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
import App from './App';
import './globals.css';

const queryClient = new QueryClient();

const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(
    <React.StrictMode>
<<<<<<< HEAD
      <ThemeProvider>
        <Provider store={store}>
          <QueryClientProvider client={queryClient}>
            <BrowserRouter>
              <App />
            </BrowserRouter>
          </QueryClientProvider>
        </Provider>
      </ThemeProvider>
=======
      <Provider store={store}>
        <QueryClientProvider client={queryClient}>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </QueryClientProvider>
      </Provider>
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
    </React.StrictMode>
  );
}
