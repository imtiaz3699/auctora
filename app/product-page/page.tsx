"use client";

/* Auctora - single lot page. Single file: data, design and logic all live here.
   Route: app/lots/[id]/page.tsx  (cards link to /lots/12, /lots/27 ...) */

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Alert, Button, ConfigProvider, Drawer, InputNumber, Tabs } from "antd";
import { MenuOutlined } from "@ant-design/icons";

/* ---------- data (replace with API) ---------- */

type Lot = { lot: number; title: string; cat: string; bid: number; bids: number; ends: string };
type Item = Lot & { specs: [string, string][] };

const P = (lot: number, title: string, cat: string, bid: number, bids: number, specs: [string, string][]): Item =>
    ({ lot, title, cat, bid, bids, ends: "2d 4h", specs });

const ITEMS: Item[] = [
    P(5, "Datejust 36 126234, Jubilee bracelet", "Watch", 8900, 14, [["Brand", "Rolex"], ["Reference", "126234"], ["Case", "36 mm, steel and white gold"], ["Movement", "Automatic"], ["Box and papers", "Full set"]]),
    P(9, "Speedmaster Professional Moonwatch", "Watch", 5200, 17, [["Brand", "Omega"], ["Reference", "310.30.42.50.01.001"], ["Case", "42 mm, steel"], ["Movement", "Manual wind"], ["Box and papers", "Full set"]]),
    P(12, "Submariner Date 126610LN", "Watch", 11800, 23, [["Brand", "Rolex"], ["Reference", "126610LN"], ["Case", "41 mm, steel"], ["Movement", "Automatic"], ["Box and papers", "Full set"]]),
    P(15, "Santos de Cartier, large model", "Watch", 6100, 11, [["Brand", "Cartier"], ["Model", "Santos de Cartier"], ["Case", "Large, steel"], ["Movement", "Automatic"], ["Box and papers", "Full set"]]),
    P(19, "Neverfull MM, Monogram canvas", "Bag", 1250, 12, [["Brand", "Louis Vuitton"], ["Model", "Neverfull MM"], ["Material", "Monogram canvas"], ["Lining", "Textile"], ["Includes", "Pouch"]]),
    P(23, "Kelly 28 Epsom, Palladium hardware", "Bag", 17800, 26, [["Brand", "Hermes"], ["Model", "Kelly 28"], ["Leather", "Epsom"], ["Hardware", "Palladium"], ["Includes", "Dust bag, lock and keys"]]),
    P(27, "Birkin 30 Togo, Gold hardware", "Bag", 14200, 31, [["Brand", "Hermes"], ["Model", "Birkin 30"], ["Leather", "Togo"], ["Hardware", "Gold"], ["Includes", "Dust bag, lock and keys"]]),
    P(33, "Classic Flap Medium, Caviar leather", "Bag", 7400, 19, [["Brand", "Chanel"], ["Model", "Classic Flap, Medium"], ["Leather", "Caviar"], ["Closure", "Turn lock"], ["Includes", "Dust bag"]]),
    P(36, "Love bracelet, 18k yellow gold", "Jewelry", 5600, 15, [["Brand", "Cartier"], ["Model", "Love bracelet"], ["Metal", "18k yellow gold"], ["Closure", "Screw"], ["Includes", "Box"]]),
    P(41, "Royal Oak 15400ST", "Watch", 21500, 18, [["Brand", "Audemars Piguet"], ["Reference", "15400ST"], ["Case", "41 mm, steel"], ["Movement", "Automatic"], ["Box and papers", "Full set"]]),
    P(47, "Diamond solitaire ring, 2.01 ct", "Jewelry", 19800, 8, [["Stone", "Round brilliant diamond, 2.01 ct"], ["Setting", "Solitaire"], ["Metal", "Platinum"], ["Includes", "Grading report"]]),
    P(52, "Alhambra pendant, onyx, 18k", "Jewelry", 2100, 7, [["Brand", "Van Cleef & Arpels"], ["Model", "Alhambra pendant"], ["Stone", "Onyx"], ["Metal", "18k yellow gold"], ["Includes", "Box"]]),
    P(58, "Diamond tennis bracelet, 18k", "Jewelry", 6400, 9, [["Stones", "Round brilliant diamonds"], ["Metal", "18k white gold"], ["Closure", "Box clasp with safety catch"]]),
    P(63, "Meisterstuck 149 fountain pen", "Accessory", 480, 4, [["Brand", "Montblanc"], ["Model", "Meisterstuck 149"], ["Nib", "18k gold"], ["Filling", "Piston"], ["Includes", "Box"]]),
    P(66, "Cartier cufflinks, 18k white gold", "Accessory", 1350, 6, [["Brand", "Cartier"], ["Metal", "18k white gold"], ["Closure", "Swivel"], ["Includes", "Box"]]),
];

const CAT_SLUG: Record<string, string> = { Watch: "watches", Bag: "bags", Jewelry: "jewelry", Accessory: "accessories" };
const CAT_LABEL: Record<string, string> = { Watch: "Watches", Bag: "Bags", Jewelry: "Jewelry", Accessory: "Accessories" };

const TEXT: Record<string, { description: string; condition: string }> = {
    Watch: {
        description: "Authenticated by our watch specialists and checked for correct parts, movement and bracelet. View the piece in person during the viewing week before bidding opens.",
        condition: "Excellent condition with light signs of wear consistent with careful use. Dial, hands and crystal are original. A full report with close-up photographs is available on request.",
    },
    Bag: {
        description: "Authenticated by our handbag specialists, who check the stamps, stitching, hardware and leather. View the piece in person during the viewing week before bidding opens.",
        condition: "Very good condition. Light wear to corners and hardware consistent with use. Interior is clean. A full report with close-up photographs is available on request.",
    },
    Jewelry: {
        description: "Authenticated and tested by our jewelry specialists. Metal and stones are verified before listing. View the piece in person during the viewing week before bidding opens.",
        condition: "Excellent condition with only light surface wear. Stones are secure and the clasp works as it should. A full report with close-up photographs is available on request.",
    },
    Accessory: {
        description: "Authenticated by our specialists and checked for working condition. View the piece in person during the viewing week before bidding opens.",
        condition: "Very good condition with light signs of use. Fully working. A full report with close-up photographs is available on request.",
    },
};

const step = (b: number) => (b < 1000 ? 50 : b < 5000 ? 100 : b < 10000 ? 250 : 500);

/* ---------- shared bits ---------- */

const goldBtn = {
    style: { background: "#C49A50", borderColor: "#C49A50", color: "#101B2D", fontWeight: 600 },
};
const bidBtn = {
    style: { background: "#16845B", borderColor: "#16845B", color: "#fff", fontWeight: 600 },
};

const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

function LotCard({ l }: { l: Lot }) {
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


function useCountdown(target: Date) {
    const [left, setLeft] = useState<number | null>(null);
    useEffect(() => {
        const tick = () => setLeft(Math.max(0, target.getTime() - Date.now()));
        tick();
        const id = setInterval(tick, 1000);
        return () => clearInterval(id);
    }, [target]);
    if (left === null) return null;
    const s = Math.floor(left / 1000);
    return {
        days: Math.floor(s / 86400),
        hours: Math.floor((s % 86400) / 3600),
        minutes: Math.floor((s % 3600) / 60),
        seconds: s % 60,
    };
}


/* ---------- header / footer (same markup as the landing page) ---------- */

const NAV = [
    { label: "Auctions", href: "/auctions" },
    { label: "Categories", href: "/#categories" },
    { label: "How it works", href: "/#how" },
    { label: "Sell with us", href: "/#sell" },
    { label: "FAQ", href: "/#faq" },
];

function SiteHeader() {
    const [menu, setMenu] = useState(false);
    const isActive = (href: string) => href === "/auctions";

    return (
        <>
            <header className="sticky top-0 z-40 border-b border-navy-border bg-navy/95 backdrop-blur">
                <div className="mx-auto flex h-16 max-w-[1180px] items-center justify-between px-5">
                    <Link href="/" className="no-underline font-serif text-[26px] tracking-wide text-ivory">
                        Auct<span className="text-gold">ora</span>
                    </Link>
                    <nav className="hidden items-center gap-7 min-[901px]:flex" aria-label="Main">
                        {NAV.map((n) => (
                            <Link key={n.href} href={n.href} className={`no-underline text-[14px] transition hover:text-gold ${isActive(n.href) ? "text-gold" : "text-ivory/80"}`}>
                                {n.label}
                            </Link>
                        ))}
                    </nav>
                    <div className="hidden items-center gap-4 min-[901px]:flex">
                        <Link href="/login" className="no-underline text-[14px] text-ivory/80 hover:text-gold">Log in</Link>
                        <Link className="no-underline" href="/signup"><Button {...goldBtn}>Sign up</Button></Link>
                    </div>
                    <button className="text-xl text-ivory min-[901px]:hidden" aria-label="Open menu" onClick={() => setMenu(true)}>
                        <MenuOutlined />
                    </button>
                </div>
            </header>

            <Drawer open={menu} onClose={() => setMenu(false)} placement="right" width={280} title="Menu"
                styles={{ body: { background: "#101B2D" }, header: { background: "#101B2D", color: "#F5F1E8" } }}>
                <div className="flex flex-col gap-5">
                    {NAV.map((n) => (
                        <Link key={n.href} href={n.href} onClick={() => setMenu(false)} className="no-underline text-lg text-ivory">{n.label}</Link>
                    ))}
                    <Link href="/login" className="no-underline text-lg text-ivory">Log in</Link>
                    <Link className="no-underline" href="/signup"><Button block size="large" {...goldBtn}>Sign up</Button></Link>
                </div>
            </Drawer>
        </>
    );
}

function SiteFooter() {
    return (
        <footer className="bg-navy text-ivory/75">
            <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-10 px-5 py-14 min-[521px]:grid-cols-2 min-[901px]:grid-cols-4">
                <div>
                    <div className="font-serif text-[26px] text-ivory">Auct<span className="text-gold">ora</span></div>
                    <p className="mb-0 mt-3 text-[14px]">Online auctions for luxury watches, bags and jewelry.</p>
                </div>
                <div>
                    <h4 className="mb-3 font-sans text-[15px] font-bold text-ivory">Auctions</h4>
                    <ul className="mb-0 list-none pl-0 mt-3 space-y-2 text-[14px]">
                        <li><Link href="/auctions/current" className="no-underline text-ivory/75 hover:text-gold">Current auction</Link></li>
                        <li><Link href="/auctions/past" className="no-underline text-ivory/75 hover:text-gold">Past results</Link></li>
                        <li><Link href="/sell" className="no-underline text-ivory/75 hover:text-gold">Sell with us</Link></li>
                    </ul>
                </div>
                <div>
                    <h4 className="mb-3 font-sans text-[15px] font-bold text-ivory">Support</h4>
                    <ul className="mb-0 list-none pl-0 mt-3 space-y-2 text-[14px]">
                        <li><a href="/#how" className="no-underline text-ivory/75 hover:text-gold">How it works</a></li>
                        <li><a href="/#faq" className="no-underline text-ivory/75 hover:text-gold">FAQ</a></li>
                        <li><Link href="/contact" className="no-underline text-ivory/75 hover:text-gold">Contact</Link></li>
                    </ul>
                </div>
                <div>
                    <h4 className="mb-3 font-sans text-[15px] font-bold text-ivory">Legal</h4>
                    <ul className="mb-0 list-none pl-0 mt-3 space-y-2 text-[14px]">
                        <li><Link href="/terms" className="no-underline text-ivory/75 hover:text-gold">Terms and conditions</Link></li>
                        <li><Link href="/privacy" className="no-underline text-ivory/75 hover:text-gold">Privacy policy</Link></li>
                    </ul>
                </div>
            </div>
            <div className="border-t border-navy-border py-5 text-center text-[12px]">
                &copy; {new Date().getFullYear()} Auctora. All rights reserved.
            </div>
        </footer>
    );
}

/* ---------- lot detail ---------- */

const SHOTS = [
    "bg-gradient-to-br from-navy to-navy-active",
    "bg-gradient-to-tr from-navy to-navy-active",
    "bg-gradient-to-b from-navy to-navy-active",
    "bg-gradient-to-bl from-navy to-navy-active",
];

function LotDetail({ item }: { item: Item }) {
    const [shot, setShot] = useState(0);
    const inc = step(item.bid);
    const next = item.bid + inc;
    const [amount, setAmount] = useState<number>(next);
    const [needLogin, setNeedLogin] = useState(false);
    const [endsAt] = useState(() => new Date(Date.now() + (2 * 24 + 4) * 3600 * 1000));
    const t = useCountdown(endsAt);
    const text = TEXT[item.cat];

    const history = Array.from({ length: Math.min(item.bids, 5) }, (_, i) => ({
        bidder: `Bidder ${1000 + ((item.lot * 37 + i * 113) % 9000)}`,
        amount: item.bid - i * inc,
        when: `${2 + i * 9} min ago`,
    }));

    const related = [
        ...ITEMS.filter((i) => i.cat === item.cat && i.lot !== item.lot),
        ...ITEMS.filter((i) => i.cat !== item.cat),
    ].slice(0, 3);

    const placeBid = () => {
        if (amount < next) setAmount(next);
        setNeedLogin(true);
    };

    const panelText = "max-w-[680px] text-[15px] leading-[1.6] text-ink-body";

    return (
        <ConfigProvider theme={{ token: { colorPrimary: "#C49A50" } }}>
            <section className="mx-auto max-w-[1180px] px-5 py-10 min-[901px]:py-[56px]">
                <nav aria-label="Breadcrumb" className="mb-8 text-[14px] text-ink-muted">
                    <Link href="/auctions" className="no-underline text-ink-muted hover:text-gold-text">Auctions</Link>
                    <span className="mx-2">/</span>
                    <Link href={`/auctions?category=${CAT_SLUG[item.cat]}`} className="no-underline text-ink-muted hover:text-gold-text">{CAT_LABEL[item.cat]}</Link>
                    <span className="mx-2">/</span>
                    <span className="text-ink">Lot {item.lot}</span>
                </nav>

                <div className="grid grid-cols-1 gap-10 min-[901px]:grid-cols-[1.1fr_1fr]">
                    {/* Gallery: swap for next/image once you have product photos */}
                    <div>
                        <div className={`aspect-[4/5] p-4 ${SHOTS[shot]}`}>
                            <span className="bg-gold px-2 py-1 text-[12px] font-semibold text-navy">Lot {item.lot}</span>
                        </div>
                        <div className="mt-3 grid grid-cols-4 gap-3">
                            {SHOTS.map((g, i) => (
                                <button
                                    key={g}
                                    type="button"
                                    aria-label={`View photo ${i + 1}`}
                                    onClick={() => setShot(i)}
                                    className={`aspect-square cursor-pointer border-2 p-0 ${g} ${i === shot ? "border-gold" : "border-transparent"}`}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Summary and bid box */}
                    <div>
                        <p className="mb-2 text-[14px] text-gold-text">{item.cat}</p>
                        <h1 className="mb-3 font-serif text-[clamp(28px,3.6vw,40px)] font-medium leading-[1.2] text-ink">{item.title}</h1>
                        <p className="mb-6 text-[14px] text-ink-muted">Auction 151, Fine Watches and Collectibles</p>

                        <div className="border border-ivory-border bg-ivory-hover p-6">
                            <div className="flex items-end justify-between gap-4">
                                <div>
                                    <p className="mb-1 text-[14px] text-ink-muted">Current bid</p>
                                    <p className="mb-0 font-serif text-[36px] font-medium leading-[1.2] text-ink">{usd(item.bid)}</p>
                                </div>
                                <p className="mb-1 text-[14px] text-ink-muted">{item.bids} bids</p>
                            </div>

                            <p className="mb-2 mt-5 text-[14px] text-ink-muted">Bidding closes in</p>
                            <div className="grid grid-cols-4 gap-3" aria-live="off">
                                {(["days", "hours", "minutes", "seconds"] as const).map((k) => (
                                    <div key={k} className="bg-navy-dark py-3 text-center ring-1 ring-navy-border">
                                        <div className="font-serif text-[24px] font-medium tabular-nums text-gold">
                                            {t ? String(t[k]).padStart(2, "0") : "--"}
                                        </div>
                                        <div className="mt-1 text-[12px] text-ivory/60">{k}</div>
                                    </div>
                                ))}
                            </div>

                            <p className="mb-2 mt-5 text-[14px] text-ink-muted">Your bid (minimum {usd(next)})</p>
                            <InputNumber
                                size="large"
                                prefix="$"
                                min={next}
                                step={inc}
                                value={amount}
                                onChange={(v) => setAmount(v ?? next)}
                                style={{ width: "100%" }}
                                aria-label="Your bid"
                            />
                            <div className="mt-3 flex flex-wrap gap-2">
                                {[next, next + inc, next + inc * 2].map((v) => (
                                    <Button key={v} onClick={() => setAmount(v)}>{usd(v)}</Button>
                                ))}
                            </div>
                            <Button block size="large" className="!mt-4" {...bidBtn} onClick={placeBid}>Place bid</Button>

                            {needLogin && (
                                <Alert
                                    className="!mt-4"
                                    type="info"
                                    showIcon
                                    message="Log in to place your bid"
                                    description={
                                        <span>
                                            <Link href="/login" className="no-underline text-gold-text">Log in</Link> or{" "}
                                            <Link href="/signup" className="no-underline text-gold-text">create a free account</Link> to bid on this lot.
                                        </span>
                                    }
                                />
                            )}

                            <p className="mb-0 mt-4 text-[14px] text-ink-muted">
                                A buyer&apos;s premium applies to the winning bid. Delivery is insured and tracked.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Details */}
                <div className="mt-12">
                    <Tabs
                        items={[
                            {
                                key: "details",
                                label: "Details",
                                children: (
                                    <div className="max-w-[680px]">
                                        {item.specs.map(([k, v]) => (
                                            <div key={k} className="grid grid-cols-[140px_1fr] gap-4 border-b border-ivory-border py-3 text-[14px]">
                                                <dt className="text-ink-muted">{k}</dt>
                                                <dd className="m-0 text-ink">{v}</dd>
                                            </div>
                                        ))}
                                    </div>
                                ),
                            },
                            { key: "description", label: "Description", children: <p className={`mb-0 ${panelText}`}>{text.description}</p> },
                            { key: "condition", label: "Condition report", children: <p className={`mb-0 ${panelText}`}>{text.condition}</p> },
                            {
                                key: "bids",
                                label: `Bid history (${item.bids})`,
                                children: (
                                    <div className="max-w-[680px]">
                                        {history.map((h, i) => (
                                            <div key={h.bidder} className="flex items-center justify-between border-b border-ivory-border py-3 text-[14px]">
                                                <span className="text-ink">{h.bidder}{i === 0 && <span className="ml-2 text-gold-text">Highest bid</span>}</span>
                                                <span className="text-ink-muted">{h.when}</span>
                                                <span className="font-semibold text-ink">{usd(h.amount)}</span>
                                            </div>
                                        ))}
                                    </div>
                                ),
                            },
                            {
                                key: "shipping",
                                label: "Shipping and payment",
                                children: (
                                    <p className={`mb-0 ${panelText}`}>
                                        Pay securely after the auction closes. Every winning bid ships insured and tracked. A buyer&apos;s premium applies to the winning bid and is added to your invoice.
                                    </p>
                                ),
                            },
                        ]}
                    />
                </div>
            </section>

            {/* More lots */}
            <section className="bg-ivory-2">
                <div className="mx-auto max-w-[1180px] px-5 py-16 min-[901px]:py-[88px]">
                    <div className="flex items-end justify-between gap-4">
                        <h2 className="font-serif text-[clamp(28px,4vw,40px)] font-medium leading-[1.2]">More lots to explore</h2>
                        <Link href="/auctions" className="no-underline text-[14px] font-medium text-gold-text hover:underline">View all lots</Link>
                    </div>
                    <div className="mt-10 grid grid-cols-1 gap-5 min-[521px]:grid-cols-2 min-[901px]:grid-cols-3">
                        {related.map((l) => (
                            <LotCard key={l.lot} l={l} />
                        ))}
                    </div>
                </div>
            </section>
        </ConfigProvider>
    );
}

/* ---------- page ---------- */

export default function LotPage() {
    const params = useParams<{ id: string }>();
    const item = ITEMS.find((i) => String(i.lot) === String(params?.id));

    return (
        <main>
            <SiteHeader />
            {item?.length > 0 ? (
                <LotDetail key={item.lot} item={item} />
            ) : (
                <section className="mx-auto max-w-[1180px] px-5 py-24 text-center">
                    <h1 className="mb-3 font-serif text-[clamp(28px,4vw,40px)] font-medium leading-[1.2]">Lot not found</h1>
                    <p className="mb-6 text-[16px]">This lot is not in the current auction. Browse the catalogue to find another.</p>
                    <Link href="/auctions"><Button size="large" {...goldBtn}>Browse the catalogue</Button></Link>
                </section>
            )}
            <SiteFooter />
        </main>
    );
}