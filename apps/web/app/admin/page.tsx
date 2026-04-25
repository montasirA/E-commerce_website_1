import { AdminShell } from "@/components/admin-shell";

export default function AdminPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 rounded-[36px] border border-black/8 bg-black px-6 py-10 text-white sm:px-10">
        <p className="text-xs uppercase tracking-[0.28em] text-white/50">Admin dashboard</p>
        <h1 className="mt-4 font-display text-5xl text-balance sm:text-6xl">
          Full operational control for products, orders, customers, and campaigns.
        </h1>
      </div>
      <AdminShell />
    </section>
  );
}

