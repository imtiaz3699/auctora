import Link from "next/link";
import Logo from "./Logo";

export default function AuthShell({ title, subtitle, children, footer, isDashboard }: {
  title: string; subtitle: string; children: React.ReactNode; footer: React.ReactNode; isDashboard?: boolean;
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <aside className="relative hidden flex-col justify-between bg-navy p-12 lg:flex">
        <Logo />
        <div>
          <h2 className="font-serif text-4xl leading-tight !text-ivory">Every lot, verified.<br />Every bid, on the record.</h2>
          <p className="mt-4 max-w-md text-[#D1D5DB]">Join collectors and sellers bidding on authenticated watches, art, antiques and more.</p>
        </div>
        <p className="text-sm text-[#89909B]">© {new Date().getFullYear()} Auctora</p>
        <div className="absolute inset-y-0 right-0 w-1 bg-gold" />
      </aside>
      <main className="flex items-center justify-center px-5 py-10">
        <div className="w-full max-w-md">
          <div className="mb-8 lg:hidden"><Logo dark /></div>
          <h1 className="text-3xl">{title}</h1>
          <p className="mb-8 mt-2 text-ink-body">{subtitle}</p>
          {children}
          <div className="mt-6 text-center text-sm text-ink-body">{footer}</div>
          {
            !isDashboard && <div className="mt-8 text-center text-xs"><Link href="/">Back to home</Link></div>
          }
        </div>
      </main>
    </div>
  );
}
