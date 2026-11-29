'use client'
import Link from "next/link";
import { Button } from "antd";
import { SafetyCertificateOutlined, ThunderboltOutlined, TrophyOutlined, SearchOutlined } from "@ant-design/icons";
import Logo from "@/components/Logo";
import StatusTag from "@/components/StatusTag";
import { useAppDispatch, useAppSelector } from '@/lib/redux/hooks'

const lots = [
  { title: "1968 Heuer Carrera Chronograph", bid: "$4,850", reserve: true, ends: "2h 14m", status: "Live" },
  { title: "Oil on canvas, Venetian harbour, c.1890", bid: "$12,300", reserve: false, ends: "5h 41m", status: "Live" },
  { title: "Art Deco sapphire cocktail ring", bid: "$2,100", reserve: true, ends: "Starts Dec 2", status: "Upcoming" },
  { title: "First edition set, Dickens (12 vols)", bid: "$7,450", reserve: true, ends: "Closed", status: "Sold" },
];

const features = [
  { icon: <SafetyCertificateOutlined />, t: "Verified sellers", d: "Every seller is identity-checked before they can list a lot." },
  { icon: <ThunderboltOutlined />, t: "Live bidding", d: "See the highest bid and the countdown update in real time." },
  { icon: <TrophyOutlined />, t: "Reserve transparency", d: "Know whether the reserve is met before you bid." },
  { icon: <SearchOutlined />, t: "Find what you collect", d: "Browse by category, price range and ending time." },
];

export default function LandingPage() {
  const count = useAppSelector((state) => state.counter.value);
  const dispatch = useAppDispatch();
  console.log(count,'fasdlkfjhasldkfjhasldkj')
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
          <div className="flex items-center gap-2">
            <Link href="/login"><Button type="text" style={{ color: "#D1D5DB" }}>Log in</Button></Link>
            <Link href="/signup"><Button type="primary">Sign up</Button></Link>
          </div>
        </div>
      </header>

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

      <section className="bg-ivory-2">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <h2 className="mb-10 max-w-xl text-3xl">Built so buyers and sellers can both relax</h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <div key={f.t}>
                <div className="mb-3 text-2xl text-gold-dark">{f.icon}</div>
                <h3 className="font-serif text-lg">{f.t}</h3>
                <p className="mt-1 text-sm">{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center">
          <h2 className="max-w-xl text-3xl !text-ivory">Have something to sell? List your first lot today.</h2>
          <Link href="/signup"><Button type="primary" size="large">Create a seller account</Button></Link>
        </div>
      </section>

      <footer className="border-t border-navy-border bg-navy-dark">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-8 text-sm text-[#89909B] sm:flex-row sm:justify-between sm:px-6">
          <Logo />
          <span>© {new Date().getFullYear()} Auctora. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
