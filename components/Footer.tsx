import React from 'react'
import Logo from './Logo'
function Footer() {
    return (
        <footer className="border-t border-navy-border bg-navy-dark">
            <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-8 text-sm text-[#89909B] sm:flex-row sm:justify-between sm:px-6">
                <Logo />
                <span>© {new Date().getFullYear()} Auctora. All rights reserved.</span>
            </div>
        </footer>
    )
}

export default Footer
