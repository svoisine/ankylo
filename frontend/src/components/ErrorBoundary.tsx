/**
 * src/components/ErrorBoundary.tsx
 * 
 * catches uncaught errors in any descendent compnent during render,
 * in lifecycle methods, and in constructors. shows a fallback UI
 * instead of a blank white screen.
 * 
 * NOT caught by error boundaries (React limitation):
 *      - Event handlers (try/catch at the call site, or React Query onError)
 *      - Async code (same)
 *      - Server-side rendering (N/A for this app)
 *      - Error thrown in the boundary itself
 * 
 * Class component because React only exposes error boundaries via the
 * class-component lifecycle methods getDerivedStateFromError and
 * componentDidCatch. There is no hook equivalent in React core; this
 * is one of the few remaining reasons to write a class component.
 * 
 * UPGRADE PATH (Sentry):
 *      Sentry already installed. Once initialized in main.tsx, add
 *      `Sentry.captureException(error, { context: { react: { componentStack: info.componentStack } } })`
 *      inside componentDidCatch. One line, and every crash in production
 *      lands in the Sentry dashboard with a full component stack.
 */

import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
    children: ReactNode;
    /* optional custom fallback UI. if ommited, use default */
    fallback?: ReactNode;
}

interface ErrorBoundaryState {
    hasError: boolean;
    error: Error | null;
}

export default class ErrorBoundary extends Component<
    ErrorBoundaryProps,
    ErrorBoundaryState
> {
    state: ErrorBoundaryState = {
        hasError: false,
        error: null,
    };

    // called by React during the render phase when a descendant throws
    // updates state so the next render shows teh fallback UI
    // must be a static method - React calls it on the class, not an instance.
    static getDerivedStateFromError(error: Error): ErrorBoundaryState {
        return { hasError: true, error };
    }

    // called by React in the commit phase, after the error has been
    // caught. Side-effect only - logging, reporting to Sentry, etc.
    // Do NOT setState here for UI purposes; that's getDerivedStateFromError's job.
    componentDidCatch(error: Error, info: ErrorInfo): void {
        // es-lint-disable-next-line no-console
        console.error('[ErrorBoundary] Caught:', error, info);
        // UPGRADE PATH: Sentry.captureException(error, { contexts: { react: { componentStack: info.componentStack } } });
    }

    handleReset = () => {
        this.setState({ hasError: false, error: null });
    };

    handleReload = () => {
        window.location.reload();
    };

    render() {
        if (!this.state.hasError) {
            return this.props.children;
        }

        if (this.props.fallback) {
            return this.props.fallback;
        }

        const message = this.state.error?.message ?? 'Unkown error';

        return (
            <section className="mx-auto max-w-2xl px-4 py-24 text-center md:py-32">
                <p className="text-sm font-semibold uppercase tracking-widest text-ink-muted mb-4">
                    Something went wrong
                </p>
                <h1 className="font-serif text-4xl font-bold text-soft-black mb-4 md:text-5xl">
                    We hit a snag
                </h1>
                <p className="text-base text-ink-muted mb-10 max-w-md mx-auto">
                    An unexpected error prevented this page from loading.
                    Try again, or reload the page.
                </p>

                {/*
                    Dev-only error details. In production we'd show nothing here
                    because surfacing raw error messages can leak internals
                    (stack traces, file paths, db error wording) that are useful
                    to attackers. Vite exposes import.meta.env.DEV as a boolean.
                */}
                {import.meta.env.DEV && (
                    <pre className="text-left text-xs text-ink-muted bg-cream-raised p-4 rounded-card mb-10 overflow-x-auto max-w-lg mx-auto">
                        {message}
                    </pre>
                )}

                <div className="flex flex-col gap-3 sm:flex-row sm:justify-center sm:gap-4">
                    <button
                        type="button"
                        onClick={this.handleReset}
                        className="inline-flex items-center justify-center rounded-pill bg-maroon px-6 py-3 text-sm font-semibold text-cream hover:bg-maroon-dark transition-colors"
                    >
                        Try again
                    </button>
                    <button
                        type="button"
                        onClick={this.handleReload}
                        className="inline-flex items-center justify-center rounded-pill border border-border bg-cream px-6 py-3 text-sm font-semibold text-soft-black hover:bg-cream-raised transition-colors"
                    >
                        Reload page
                    </button>
                </div>
            </section>
        )
    }
}