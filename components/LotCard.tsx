"use client";

import Link from "next/link";
import { Button } from "antd";

export type Lot = { lot: number; title: string; cat: string; bid: number; bids: number; ends: string };

export const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

export default function LotCard({ l }: { l: Lot }) {
    return (
        <article className="flex flex-col border border-ivory-border bg-ivory">
            {/* swap for next/image once you have product photos */}
            <div className="aspect-[4/5] bg-gradient-to-br from-navy to-navy-active p-4">
                <span className="bg-gold px-2 py-1 text-[12px] font-semibold text-navy">Lot {l.lot}</span>
            </div>
            <div className="flex flex-1 flex-col p-5">
                <p className="mb-0 text-[12px] text-ink-muted">{l.cat}</p>
                <h3 className="mb-[14px] mt-1 font-serif text-[18px] font-medium leading-[1.2]">{l.title}</h3>
                <dl className="mb-0 mt-4 grid grid-cols-2 gap-2 text-[14px]">
                    <div><dt className="text-ink-muted">Current bid</dt><dd className="m-0 font-semibold">{usd(l.bid)}</dd></div>
                    <div><dt className="text-ink-muted">Bids</dt><dd className="m-0 font-semibold">{l.bids}</dd></div>
                </dl>
                <p className="mb-0 mt-3 text-[14px] text-ink-muted">Ends in {l.ends}</p>
                <Link href={`/lots/${l.lot}`} className="no-underline mt-5">
                    <Button block style={{ background: "#16845B", borderColor: "#16845B", color: "#fff", fontWeight: 600 }}>Place bid</Button>
                </Link>
            </div>
        </article>
    );
}