/**
 * src/main.tsx
 *
 * Entry point. Mounts React into the DOM and wraps the app in the provider
 * stack. Provider order matters:
 *
 *   StrictMode          — dev-only extra checks, no runtime cost
 *     BrowserRouter     — must be outside Auth0 so Auth0's redirect callback
 *                         can call useNavigate() for returnTo
 *       QueryClientProvider — TanStack Query cache available to every component
 *         App           — routes + layout + pages
 *
 * Auth0Provider is intentionally NOT here yet — we'll add it in a later step
 * once we hook up auth. For now the app runs with no login (guest mode).
 */

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import ErrorBoundary from './components/ErrorBoundary';
import App from './App'
import './index.css'

/**
 * One QueryClient per app instance. Lives for the entire session.
 * Defaults are mostly fine; we override a few for our use case.
 */
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Data is considered "fresh" for 5 minutes. Within that window,
      // navigating back to a page uses cached data instantly instead of
      // re-fetching. Tune per-query later for data that changes faster.
      staleTime: 5 * 60 * 1000,

      // Don't automatically refetch when the window regains focus. For a
      // stats product this is desirable — a user tabbing back shouldn't
      // trigger a wave of queries.
      refetchOnWindowFocus: false,

      // Retry failed requests once. Default is 3, which is overkill for a
      // UI that should fail fast and let the user retry.
      retry: 1,
    },
  },
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <QueryClientProvider client={queryClient}>
          <App />
          {/*
            Devtools panel. Only renders in development builds (vite strips
            imports from production builds based on NODE_ENV). Press the
            floating flower icon to inspect every query in the cache.
          */}
          <ReactQueryDevtools initialIsOpen={false} />
        </QueryClientProvider>
      </BrowserRouter>
    </ErrorBoundary>
  </StrictMode>,
)