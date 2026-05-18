import Link from "next/link";

export default function MerchantLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="border-b border-border bg-card px-6 py-4">
        <Link href="/" className="inline-block">
          <span className="text-xl font-bold tracking-tight text-foreground">
            Fashion<span className="text-[#E91E63]">Hero</span>
          </span>
          <span className="ml-2 text-xs text-muted-foreground font-medium uppercase tracking-widest">
            dla sprzedawców
          </span>
        </Link>
      </header>
      <main className="flex-1">{children}</main>
    </div>
  );
}
