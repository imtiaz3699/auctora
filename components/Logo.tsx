import Link from "next/link";

export default function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" className="font-serif text-2xl font-bold no-underline" style={{ color: dark ? "#172235" : "#D6AD60" }}>
      Auctora
    </Link>
  );
}
