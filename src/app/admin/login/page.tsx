import type { Metadata } from "next";
import { BrandMark } from "@/components/graphics/BrandMark";
import { LoginForm } from "@/components/admin/LoginForm";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Admin Sign In",
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string }>;
}) {
  const { from } = await searchParams;
  const safeFrom = from && from.startsWith("/admin") ? from : "/admin";

  return (
    <div className="flex min-h-screen flex-1 items-center justify-center bg-cream-dark/40 px-6 py-16">
      <div className="w-full max-w-sm rounded-2xl border border-bark/10 bg-paper p-8 shadow-lg shadow-bark/5">
        <div className="flex flex-col items-center text-center">
          <BrandMark className="h-12 w-12 text-sage-dark" />
          <h1 className="font-display mt-4 text-2xl font-semibold">Admin Sign In</h1>
          <p className="mt-2 text-sm text-bark-light">
            {siteConfig.shortName} news &amp; content
          </p>
        </div>
        <div className="mt-8">
          <LoginForm from={safeFrom} />
        </div>
      </div>
    </div>
  );
}
