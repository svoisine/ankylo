/**
 * src/components/layout/Layout.tsx
 *
 * App shell: header + main content + footer
 * Wraps every route via <Route element={<Layour />}>.
 *
 * Includes a skip-to-content link for keyboard users. Visually
 * hidden by defauly and becomes visible only when it recieves focus
 * (first Tab on any page). Standard WCAG 2.4.1 pattern.
 */

import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

export default function Layout() {
    return (
        <div className="flex flex-col min-h-screen bg-cream text-soft-black">
            {/*
                Skip link. Positioned absolute off-screen by default. On focus,
                slides into the top-left corner. Clicking (or Entering) jumps
                focus to #main-content, which is the main element's id below.
            */}
            <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-pill focus:bg-maroon focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-cream focus:outline-none focus:ring-2 focus:ring-maroon focus:ring-offset-2 focus:ring-offset-cream"
            >
                Skip to main content
            </a>

            <Header />

            <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
                <Outlet />
            </main>

            <Footer />
        </div>
    )
}