import React from 'react'
import { Button } from 'antd'
import Link from 'next/link'
import StatusTag from "@/components/StatusTag";
function HeroSection() {
    return (
        <section className="bg-navy">
            <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
                <div>
                    <h1 className="font-serif text-4xl leading-tight !text-ivory sm:text-5xl lg:text-6xl">
                        Bid on pieces with a provenance you can trust.
                    </h1>
                    <p className="mt-5 max-w-lg text-lg text-[#D1D5DB]">
                        Watches, fine art, antiques and jewellery from verified sellers, with every bid recorded and every reserve disclosed.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-3">
                        <Link href="/signup"><Button type="primary" size="large">Start bidding</Button></Link>
                        <Button size="large" ghost style={{ borderColor: "#C49A50", color: "#D6AD60" }}>Browse live auctions</Button>
                    </div>
                </div>
                <div className="rounded-xl border border-navy-border bg-navy-light p-6">
                    <div className="flex items-center justify-between"><StatusTag status="Live" /><span className="text-sm text-[#D1D5DB]">Ends in 02:14:09</span></div>
                    <h3 className="mt-4 font-serif text-2xl !text-ivory">1968 Heuer Carrera Chronograph</h3>
                    <div className="mt-6 flex items-end justify-between">
                        <div><div className="text-sm text-[#89909B]">Current bid</div><div className="font-serif text-4xl text-gold-hover">$4,850</div></div>
                        <span className="rounded bg-bid px-2 py-1 text-xs font-semibold text-white">Reserve met</span>
                    </div>
                    <Button type="primary" block size="large" className="!mt-6 !bg-bid !text-white hover:!bg-bid-hover">Place bid</Button>
                </div>
            </div>
        </section>
    )
}

export default HeroSection
