// 'use client'
// import { useAppDispatch, useAppSelector } from '@/lib/redux/hooks'
// import Navbar from "@/components/Navbar";
// import HeroSection from "@/components/HeroSection";
// import CurrentAuctions from "@/components/CurrentAuctions";
// import WhyChooseUs from "@/components/WhyChooseUs";
// import SellWithUs from "@/components/SellWithUs";
// import Footer from "@/components/Footer";
// import { logout, logoutUser } from '@/lib/redux/auth/authSlice';
// export default function LandingPage() {
//   const auth = useAppSelector((state) => state.auth);
//   const dispatch = useAppDispatch();
//   console.log(auth,'fasdlfkjhasdlkfjh')
//   const handleLogout = async () => {
//     try {
//       await logoutUser();
//     } catch (error) {
//       console.error("Logout failed:", error);
//     } finally {
//       dispatch(logout());
//     }
//   };
//   return (
//     <>
//       <Navbar user={auth.user} logout = {handleLogout} />
//       <HeroSection />
//       <CurrentAuctions />
//       <WhyChooseUs />
//       <SellWithUs />
//       <Footer />
//     </>
//   );
// }
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button, Collapse, Drawer } from "antd";
import {
  MenuOutlined,
  SafetyCertificateOutlined,
  EyeOutlined,
  ThunderboltOutlined,
  CarOutlined,
} from "@ant-design/icons";

/* ---------- content (replace with API data) ---------- */

const CATEGORIES = [
  { name: "Watches", count: 120, note: "Rolex, Patek Philippe, Audemars Piguet" },
  { name: "Bags", count: 64, note: "Hermes, Chanel, Louis Vuitton" },
  { name: "Jewelry", count: 48, note: "Diamonds, gold, signed pieces" },
  { name: "Accessories", count: 36, note: "Pens, cufflinks, small leather goods" },
];

const LOTS = [
  { lot: 12, title: "Submariner Date 126610LN", cat: "Watch", bid: 11800, bids: 23, ends: "2d 4h" },
  { lot: 27, title: "Birkin 30 Togo, Gold hardware", cat: "Bag", bid: 14200, bids: 31, ends: "2d 4h" },
  { lot: 41, title: "Royal Oak 15400ST", cat: "Watch", bid: 21500, bids: 18, ends: "2d 4h" },
  { lot: 58, title: "Diamond tennis bracelet, 18k", cat: "Jewelry", bid: 6400, bids: 9, ends: "2d 4h" },
];

const STEPS = [
  { title: "Create your account", text: "Register for free and verify your identity so you can bid." },
  { title: "Inspect the lots", text: "Read condition reports and view each piece in person before bidding opens." },
  { title: "Place your bids", text: "Bid from any device while the auction is live. Raise your limit at any time." },
  { title: "Win and receive", text: "Pay securely and get your piece delivered, insured and tracked." },
];

const TRUST = [
  { icon: <SafetyCertificateOutlined />, title: "Authenticated", text: "Every lot is checked by specialists before it is listed." },
  { icon: <EyeOutlined />, title: "Inspect first", text: "Viewing opens a week before bidding, with full condition reports." },
  { icon: <ThunderboltOutlined />, title: "Live bidding", text: "See bids as they arrive and get alerts when you are outbid." },
  { icon: <CarOutlined />, title: "Insured delivery", text: "Tracked, insured shipping on every winning bid." },
];

const FAQ = [
  { key: "1", label: "Is there a fee to join?", children: "No. Registration is free. A buyer's premium applies to winning bids and is shown on each lot." },
  { key: "2", label: "How do I know a piece is authentic?", children: "Specialists authenticate every lot, and the condition report lists papers, box and service history." },
  { key: "3", label: "Can I inspect before I bid?", children: "Yes. Each auction has a viewing week before bidding opens." },
  { key: "4", label: "How do I sell with Auctora?", children: "Submit photos and details of your piece. We value it, list it and handle the sale." },
];

const NAV = [
  { label: "Auctions", href: "#auctions" },
  { label: "Categories", href: "#categories" },
  { label: "How it works", href: "#how" },
  { label: "Sell with us", href: "#sell" },
  { label: "FAQ", href: "#faq" },
];

/* ---------- helpers ---------- */

const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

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

const goldBtn = {
  style: { background: "#C49A50", borderColor: "#C49A50", color: "#101B2D", fontWeight: 600 },
};

/* ---------- page ---------- */

export default function LandingPage() {
  const [menu, setMenu] = useState(false);
  // Next auction closes in ~3 days; wire this to your API
  const [endsAt] = useState(() => new Date(Date.now() + 3 * 24 * 3600 * 1000));
  const t = useCountdown(endsAt);

  return (
    <main>
      <header className="sticky top-0 z-40 border-b border-navy-border bg-navy/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[1180px] items-center justify-between px-5">
          <Link href="/" className="no-underline font-serif text-[26px] tracking-wide text-ivory">
            Auct<span className="text-gold">ora</span>
          </Link>
          <nav className="hidden items-center gap-7 min-[901px]:flex" aria-label="Main">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="no-underline text-[14px] text-ivory/80 transition hover:text-gold">
                {n.label}
              </a>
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
            <a key={n.href} href={n.href} onClick={() => setMenu(false)} className="no-underline text-lg text-ivory">{n.label}</a>
          ))}
          <Link href="/login" className="no-underline text-lg text-ivory">Log in</Link>
          <Link className="no-underline" href="/signup"><Button block size="large" {...goldBtn}>Sign up</Button></Link>
        </div>
      </Drawer>

      {/* Hero */}
      <section className="bg-navy text-ivory">
        <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-12 px-5 py-14 min-[901px]:grid-cols-2 min-[901px]:py-[88px]">
          <div className="flex flex-col justify-center">
            <h1 className="text-ivory font-serif font-medium text-[clamp(34px,5vw,58px)] leading-[1.2]">
              Luxury watches, bags and jewelry, sold to the highest bidder
            </h1>
            <p className="mb-0 mt-6 max-w-lg text-[18px] text-ivory/75">
              Bid on authenticated pieces from leading houses. Inspect each lot first, bid live, and
              receive your win with insured delivery.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link className="no-underline" href="/signup"><Button size="large" {...goldBtn}>Register to bid</Button></Link>
              <a className="no-underline" href="#auctions">
                <Button size="large" ghost style={{ color: "#F5F1E8", borderColor: "rgba(245,241,232,.4)" }}>
                  View current auction
                </Button>
              </a>
            </div>
          </div>

          {/* Live auction panel */}
          <div id="auctions" className="rounded-sm border border-gold/40 bg-navy-light p-8 self-center">
            <p className="mb-0 text-[14px] text-gold">Auction 151 is live</p>
            <h2 className="mb-1 mt-2 font-serif font-medium text-[28px] leading-[1.2] text-ivory">Fine Watches and Collectibles</h2>
            <p className="mb-0 mt-1 text-[14px] text-ivory/70">150 lots. Bidding closes in</p>
            <div className="mt-5 grid grid-cols-4 gap-3" aria-live="off">
              {(["days", "hours", "minutes", "seconds"] as const).map((k) => (
                <div key={k} className="rounded-sm bg-navy-dark py-4 text-center ring-1 ring-navy-border">
                  <div className="font-serif text-[30px] font-medium tabular-nums text-gold">
                    {t ? String(t[k]).padStart(2, "0") : "--"}
                  </div>
                  <div className="mt-1 text-[12px] text-ivory/60">{k}</div>
                </div>
              ))}
            </div>
            <Link href="/auctions/current" className="no-underline mt-6 block">
              <Button block size="large" {...goldBtn}>Browse the catalogue</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="mx-auto max-w-[1180px] px-5 py-16 min-[901px]:py-[88px]">
        <h2 className="font-serif font-medium text-[clamp(28px,4vw,40px)] leading-[1.2]">Browse by category</h2>
        <div className="mt-10 grid grid-cols-1 gap-5 min-[521px]:grid-cols-2 min-[901px]:grid-cols-4">
          {CATEGORIES.map((c) => (
            <Link key={c.name} href={`/auctions?category=${c.name.toLowerCase()}`}
              className="no-underline group text-ink-body border border-ivory-border bg-ivory-hover p-6 transition hover:border-gold hover:bg-white">
              <h3 className="font-serif text-[24px] font-medium leading-[1.2] text-ink">{c.name}</h3>
              <p className="mb-0 mt-2 text-[14px] text-ink-body">{c.note}</p>
              <p className="mb-0 mt-6 text-[14px] font-medium text-gold-text">{c.count} lots</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured lots */}
      <section className="bg-ivory-2">
        <div className="mx-auto max-w-[1180px] px-5 py-16 min-[901px]:py-[88px]">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-serif font-medium text-[clamp(28px,4vw,40px)] leading-[1.2]">Featured lots</h2>
            <Link href="/auctions/current" className="no-underline text-[14px] font-medium text-gold-text hover:underline">View all lots</Link>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-5 min-[521px]:grid-cols-2 min-[901px]:grid-cols-4">
            {LOTS.map((l) => (
              <article key={l.lot} className="flex flex-col border border-ivory-border bg-ivory">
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
            ))}
          </div>
        </div>
      </section>

      {/* How it works (a real sequence) */}
      <section id="how" className="mx-auto max-w-[1180px] px-5 py-16 min-[901px]:py-[88px]">
        <h2 className="font-serif font-medium text-[clamp(28px,4vw,40px)] leading-[1.2]">How bidding works</h2>
        <ol className="mb-0 list-none pl-0 mt-10 grid grid-cols-1 gap-8 min-[521px]:grid-cols-2 min-[901px]:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.title} className="border-t-2 border-gold pt-5">
              <span className="font-serif text-[32px] text-gold-text">{i + 1}</span>
              <h3 className="mb-2 mt-[10px] font-sans text-[18px] font-semibold leading-[1.2]">{s.title}</h3>
              <p className="mb-0 mt-2 text-[14px] text-ink-body">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Trust */}
      <section className="bg-navy text-ivory">
        <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-8 px-5 py-[72px] min-[521px]:grid-cols-2 min-[901px]:grid-cols-4">
          {TRUST.map((t) => (
            <div key={t.title}>
              <div className="mb-4 grid h-9 w-9 place-items-center rounded-full border border-gold text-base text-gold">{t.icon}</div>
              <h3 className="mb-2 font-serif text-[20px] font-medium leading-[1.2] text-ivory">{t.title}</h3>
              <p className="mb-0 mt-2 text-[14px] text-ivory/70">{t.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Sell */}
      <section id="sell" className="mx-auto max-w-[1180px] px-5 py-16 min-[901px]:py-[88px]">
        <div className="grid items-center gap-8 border border-gold/60 p-7 min-[901px]:grid-cols-[2fr_1fr] min-[901px]:p-12">
          <div>
            <h2 className="font-serif font-medium text-[clamp(28px,4vw,40px)] leading-[1.2]">Have a piece to sell?</h2>
            <p className="mb-0 mt-4 max-w-xl text-ink-body">
              Send us photos and details. We value your watch, bag or jewelry, list it to our bidders
              and manage the sale from start to payout.
            </p>
          </div>
          <div className="min-[901px]:text-right">
            <Link className="no-underline" href="/sell"><Button size="large" {...goldBtn}>Submit an item</Button></Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-3xl px-5 pb-16 min-[901px]:pb-[88px]">
        <h2 className="font-serif font-medium text-[clamp(28px,4vw,40px)] leading-[1.2]">Questions</h2>
        <Collapse ghost accordion items={FAQ} className="mt-6" />
      </section>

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
              <li><a href="#how" className="no-underline text-ivory/75 hover:text-gold">How it works</a></li>
              <li><a href="#faq" className="no-underline text-ivory/75 hover:text-gold">FAQ</a></li>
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
    </main>
  );
}