import Link from "next/link";
import { ExternalLink, LogOut, Plus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { BrandMark } from "@/components/graphics/BrandMark";
import { logout } from "@/app/admin/(protected)/actions";

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen flex-1 flex-col bg-cream-dark/30">
      <header className="border-b border-bark/10 bg-paper">
        <Container className="flex h-16 flex-wrap items-center justify-between gap-4 py-3">
          <Link href="/admin" className="flex items-center gap-2 text-bark">
            <BrandMark className="h-7 w-7 text-sage-dark" />
            <span className="font-display text-lg font-semibold">AWBN Admin</span>
          </Link>
          <nav className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/admin/posts/new"
              className="inline-flex items-center gap-1.5 rounded-full bg-gold px-4 py-2 text-xs font-semibold tracking-wide text-bark uppercase shadow-sm shadow-bark/10 transition-colors hover:bg-gold-light"
            >
              <Plus className="h-4 w-4" strokeWidth={2} />
              New Post
            </Link>
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-bark/15 px-4 py-2 text-xs font-semibold tracking-wide text-bark uppercase transition-colors hover:bg-cream-dark"
            >
              <ExternalLink className="h-4 w-4" strokeWidth={2} />
              View Site
            </a>
            <form action={logout}>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-full border border-bark/15 px-4 py-2 text-xs font-semibold tracking-wide text-bark uppercase transition-colors hover:bg-cream-dark"
              >
                <LogOut className="h-4 w-4" strokeWidth={2} />
                Sign Out
              </button>
            </form>
          </nav>
        </Container>
      </header>
      <main className="flex-1">
        <Container className="py-10">{children}</Container>
      </main>
    </div>
  );
}
