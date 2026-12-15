"use client";

/* Auctora - lot listing page. Single file: data, design and logic all live here.
   Route: app/auctions/page.tsx  (landing links to /auctions and /auctions?category=watches) */

import { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Button, Checkbox, ConfigProvider, Drawer, Empty, Input, Pagination, Select, Slider } from "antd";
import { FilterOutlined, MenuOutlined, SearchOutlined } from "@ant-design/icons";

/* ---------- data (replace with API) ---------- */

type Lot = { lot: number; title: string; cat: string; bid: number; bids: number; ends: string };

// Replace with an API call. `cat` values must match CATEGORY_LABELS below.
const L = (lot: number, title: string, cat: string, bid: number, bids: number): Lot =>
  ({ lot, title, cat, bid, bids, ends: "2d 4h" });

const ALL_LOTS: Lot[] = [
  L(5, "Datejust 36 126234, Jubilee bracelet", "Watch", 8900, 14),
  L(9, "Speedmaster Professional Moonwatch", "Watch", 5200, 17),
  L(12, "Submariner Date 126610LN", "Watch", 11800, 23),
  L(15, "Santos de Cartier, large model", "Watch", 6100, 11),
  L(19, "Neverfull MM, Monogram canvas", "Bag", 1250, 12),
  L(23, "Kelly 28 Epsom, Palladium hardware", "Bag", 17800, 26),
  L(27, "Birkin 30 Togo, Gold hardware", "Bag", 14200, 31),
  L(33, "Classic Flap Medium, Caviar leather", "Bag", 7400, 19),
  L(36, "Love bracelet, 18k yellow gold", "Jewelry", 5600, 15),
  L(41, "Royal Oak 15400ST", "Watch", 21500, 18),
  L(47, "Diamond solitaire ring, 2.01 ct", "Jewelry", 19800, 8),
  L(52, "Alhambra pendant, onyx, 18k", "Jewelry", 2100, 7),
  L(58, "Diamond tennis bracelet, 18k", "Jewelry", 6400, 9),
  L(63, "Meisterstuck 149 fountain pen", "Accessory", 480, 4),
  L(66, "Cartier cufflinks, 18k white gold", "Accessory", 1350, 6),
];

const CATEGORY_LABELS = [
  { value: "Watch", label: "Watches" },
  { value: "Bag", label: "Bags" },
  { value: "Jewelry", label: "Jewelry" },
  { value: "Accessory", label: "Accessories" },
];

// URL slug (from the landing page category cards) -> category value
const SLUG_TO_CAT: Record<string, string> = {
  watches: "Watch",
  bags: "Bag",
  jewelry: "Jewelry",
  accessories: "Accessory",
};

const PRICE_MAX = 25000;

/* ---------- shared bits ---------- */

const goldBtn = {
  style: { background: "#C49A50", borderColor: "#C49A50", color: "#101B2D", fontWeight: 600 },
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

/* ---------- listing ---------- */

const PAGE_SIZE = 6;

const SORTS = [
  { value: "lot", label: "Lot number" },
  { value: "low", label: "Price: low to high" },
  { value: "high", label: "Price: high to low" },
  { value: "bids", label: "Most bids" },
];

function AuctionListing({ initialCategories }: { initialCategories: string[] }) {
  const [query, setQuery] = useState("");
  const [cats, setCats] = useState<string[]>(initialCategories);
  const [range, setRange] = useState<[number, number]>([0, PRICE_MAX]);
  const [sort, setSort] = useState("lot");
  const [page, setPage] = useState(1);
  const [drawer, setDrawer] = useState(false);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const r = ALL_LOTS.filter(
      (l) =>
        (!q || l.title.toLowerCase().includes(q) || String(l.lot) === q) &&
        (cats.length === 0 || cats.includes(l.cat)) &&
        l.bid >= range[0] &&
        l.bid <= range[1],
    );
    const by = {
      lot: (a: typeof r[0], b: typeof r[0]) => a.lot - b.lot,
      low: (a: typeof r[0], b: typeof r[0]) => a.bid - b.bid,
      high: (a: typeof r[0], b: typeof r[0]) => b.bid - a.bid,
      bids: (a: typeof r[0], b: typeof r[0]) => b.bids - a.bids,
    }[sort as "lot" | "low" | "high" | "bids"];
    return [...r].sort(by);
  }, [query, cats, range, sort]);

  const isFiltered = query !== "" || cats.length > 0 || range[0] > 0 || range[1] < PRICE_MAX;
  const clear = () => { setQuery(""); setCats([]); setRange([0, PRICE_MAX]); setPage(1); };
  const items = results.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const filters = (
    <div className="flex flex-col gap-8">
      <div>
        <h3 className="mb-3 font-sans text-[15px] font-bold text-ink">Category</h3>
        <Checkbox.Group
          value={cats}
          onChange={(v) => { setCats(v as string[]); setPage(1); }}
          style={{ display: "flex", flexDirection: "column", gap: 10 }}
          options={CATEGORY_LABELS.map((c) => ({
            value: c.value,
            label: `${c.label} (${ALL_LOTS.filter((l) => l.cat === c.value).length})`,
          }))}
        />
      </div>
      <div>
        <h3 className="mb-3 font-sans text-[15px] font-bold text-ink">Current bid</h3>
        <Slider
          range
          min={0}
          max={PRICE_MAX}
          step={500}
          value={range}
          tooltip={{ formatter: (v) => usd(v ?? 0) }}
          onChange={(v) => { setRange(v as [number, number]); setPage(1); }}
        />
        <div className="flex justify-between text-[14px] text-ink-muted">
          <span>{usd(range[0])}</span>
          <span>{usd(range[1])}</span>
        </div>
      </div>
      <Button type="link" onClick={clear} disabled={!isFiltered} style={{ padding: 0, alignSelf: "flex-start", color: isFiltered ? "#B78B43" : undefined }}>
        Clear filters
      </Button>
    </div>
  );

  return (
    <ConfigProvider theme={{ token: { colorPrimary: "#C49A50" } }}>
      <section className="mx-auto max-w-[1180px] px-5 py-12 min-[901px]:py-[72px]">
        <div className="grid grid-cols-1 gap-10 min-[901px]:grid-cols-[260px_1fr]">
          <aside className="hidden self-start border border-ivory-border bg-ivory-hover p-6 min-[901px]:block">
            {filters}
          </aside>

          <div>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <p className="mb-0 text-[14px] text-ink-muted">
                {results.length} {results.length === 1 ? "lot" : "lots"}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Input
                  allowClear
                  aria-label="Search lots"
                  placeholder="Search lots"
                  prefix={<SearchOutlined />}
                  value={query}
                  onChange={(e) => { setQuery(e.target.value); setPage(1); }}
                  style={{ width: 220 }}
                />
                <Select aria-label="Sort lots" value={sort} options={SORTS} onChange={(v) => { setSort(v); setPage(1); }} style={{ width: 190 }} />
                <Button className="min-[901px]:!hidden" icon={<FilterOutlined />} onClick={() => setDrawer(true)}>
                  Filters
                </Button>
              </div>
            </div>

            {items.length > 0 ? (
              <div className="grid grid-cols-1 gap-5 min-[521px]:grid-cols-2 min-[1101px]:grid-cols-3">
                {items.map((l) => (
                  <LotCard key={l.lot} l={l} />
                ))}
              </div>
            ) : (
              <div className="border border-ivory-border bg-ivory-hover py-16">
                <Empty description="No lots match these filters. Widen the price range or clear a category.">
                  <Button {...goldBtn} onClick={clear}>Clear filters</Button>
                </Empty>
              </div>
            )}

            <div className="mt-10 flex justify-center">
              <Pagination current={page} pageSize={PAGE_SIZE} total={results.length} onChange={setPage} showSizeChanger={false} hideOnSinglePage />
            </div>
          </div>
        </div>
      </section>

      <Drawer
        open={drawer}
        onClose={() => setDrawer(false)}
        placement="left"
        width={300}
        title="Filters"
        footer={<Button block size="large" {...goldBtn} onClick={() => setDrawer(false)}>Show {results.length} lots</Button>}
      >
        {filters}
      </Drawer>
    </ConfigProvider>
  );
}

/* ---------- page ---------- */

function AuctionsContent() {
  const sp = useSearchParams();
  const cat = SLUG_TO_CAT[(sp.get("category") ?? "").toLowerCase()];

  return (
    <main>
      <SiteHeader />

      <section className="bg-navy text-ivory">
        <div className="mx-auto max-w-[1180px] px-5 py-12 min-[901px]:py-16">
          <p className="mb-3 text-[14px] text-gold">Auction 151 is live</p>
          <h1 className="mb-3 font-serif text-[clamp(30px,4.5vw,48px)] font-medium leading-[1.2] text-ivory">
            Fine Watches and Collectibles
          </h1>
          <p className="mb-0 max-w-xl text-[16px] text-ivory/75">
            Inspect each lot, then place your bid. Bidding closes in 2d 4h.
          </p>
        </div>
      </section>

      <AuctionListing key={cat ?? "all"} initialCategories={cat ? [cat] : []} />

      <SiteFooter />
    </main>
  );
}

// useSearchParams needs a Suspense boundary in the app router
export default function AuctionsPage() {
  return (
    <Suspense fallback={null}>
      <AuctionsContent />
    </Suspense>
  );
}
