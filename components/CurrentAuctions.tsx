import React from 'react'
import StatusTag from "@/components/StatusTag";
function CurrentAuctions() {
    const lots = [
        { title: "1968 Heuer Carrera Chronograph", bid: "$4,850", reserve: true, ends: "2h 14m", status: "Live" },
        { title: "Oil on canvas, Venetian harbour, c.1890", bid: "$12,300", reserve: false, ends: "5h 41m", status: "Live" },
        { title: "Art Deco sapphire cocktail ring", bid: "$2,100", reserve: true, ends: "Starts Dec 2", status: "Upcoming" },
        { title: "First edition set, Dickens (12 vols)", bid: "$7,450", reserve: true, ends: "Closed", status: "Sold" },
    ];
    return (
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
            <div className="mb-8 flex items-end justify-between">
                <h2 className="text-3xl">Auctions this week</h2>
                <a href="#">View all auctions</a>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {lots.map((l) => (
                    <article key={l.title} className="overflow-hidden rounded-xl border border-ivory-border bg-white transition-colors hover:bg-ivory-hover">
                        <div className="h-40 bg-ivory-2" />
                        <div className="p-4">
                            <StatusTag status={l.status} />
                            <h3 className="mt-3 min-h-[3rem] font-serif text-lg leading-snug">{l.title}</h3>
                            <div className="mt-3 flex items-center justify-between text-sm">
                                <span className="font-semibold text-gold-dark">{l.bid}</span>
                                <span className="text-ink-muted">{l.ends}</span>
                            </div>
                            <div className={`mt-1 text-xs font-medium ${l.reserve ? "text-bid" : "text-danger"}`}>{l.reserve ? "Reserve met" : "Reserve not met"}</div>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    )
}

export default CurrentAuctions
