/**
 * src/components/layout/Layout.tsx
 *
 * Shared page chrome: Header above, page content in the middle, Footer
 * below. The <Outlet /> component renders whichever page component the
 * current route resolved to.
 *
 * The flex-col + min-h-screen + flex-1 pattern pushes the footer to the
 * bottom of the viewport even when page content is short, and lets long
 * content scroll normally.
 */

import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

export default function Layout() {
    return (
        <div className="flex flex-col min-h-screen bg-cream text-soft-black">
            <Header />
            <main className="flex-1">
                <Outlet />
            </main>
            <Footer />
        </div>
    )
}