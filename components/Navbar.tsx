import React from 'react'
import Logo from './Logo'
import Link from 'next/link'
import { Button } from "antd";
import { GrNotification } from "react-icons/gr";
function Navbar({ user, logout }: { user: any, logout: any }) {
    const links = [
        {
            name: "Auctions",
            url: "/"
        },
        {
            name: "Categories",
            url: "/categories"
        },
        {
            name: "How It Works",
            url: "/how-it-works"
        },
        {
            name: "Sell",
            url: "/sell"
        },
    ]

    return (
        <div>
            <header className="sticky top-0 z-20 border-b border-navy-border bg-navy">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
                    <Logo />
                    <nav className="hidden gap-8 text-sm md:flex">
                        {["Auctions", "Categories", "How it works", "Sell"].map((n) => (
                            <a key={n} href="#" className="text-[#D1D5DB] no-underline hover:text-white">{n}</a>
                        ))}
                    </nav>
                    {
                        user?.id ? <div className='flex flex-row items-center gap-5 '>
                            <GrNotification className='text-2xl cursor-pointer' />
                            {/* <div className='flex flex-row items-center gap-2 cursor-pointer'>
                                <div className='w-[30px] h-[30px] rounded-full bg-white'></div>
                                <p className='!text-ivory text-xl'>{user?.fullName}</p>
                            </div> */}
                            <div className="relative group cursor-pointer">
                                {/* Main div */}
                                <div className="flex flex-row items-center gap-2">
                                    <div className="w-[30px] h-[30px] rounded-full bg-white"></div>
                                    <p className="!text-ivory text-xl">{user?.fullName}</p>
                                </div>

                                {/* Dropdown */}
                                <div className="absolute right-0 top-full pt-2 hidden group-hover:block z-50 min-w-[180px]">
                                    <div className="bg-navy border border-white rounded-md shadow-lg overflow-hidden">
                                        <div className="px-4 py-3 text-ivory hover:bg-slate-400 transition-colors">
                                            Profile
                                        </div>

                                        <div className="px-4 py-3 text-ivory hover:bg-slate-400 transition-colors">
                                            Settings
                                        </div>

                                        <div onClick={() => logout()} className="px-4 py-3 text-ivory hover:bg-slate-400 transition-colors">
                                            Logout
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                            :
                            <div className="flex items-center gap-2">
                                <Link href="/login"><Button type="text" style={{ color: "#D1D5DB" }}>Log in</Button></Link>
                                <Link href="/signup"><Button type="primary">Sign up</Button></Link>
                            </div>
                    }
                </div>
            </header>
        </div>
    )
}

export default Navbar
