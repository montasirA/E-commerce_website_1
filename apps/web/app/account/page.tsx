import { orderTimeline } from "@/lib/data";

export default function AccountPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-8 xl:grid-cols-[320px,1fr]">
        <aside className="rounded-[32px] border border-black/8 bg-[#f0e7dc] p-6">
          <p className="text-xs uppercase tracking-[0.28em] text-black/40">Profile</p>
          <h1 className="mt-4 font-display text-4xl">Client dashboard</h1>
          <div className="mt-6 space-y-3 text-sm text-black/70">
            {["Overview", "Orders", "Wishlist", "Addresses", "Payments", "Notifications"].map(
              (item) => (
                <div key={item} className="rounded-2xl border border-black/8 bg-white/70 px-4 py-3">
                  {item}
                </div>
              )
            )}
          </div>
        </aside>
        <div className="space-y-6">
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { label: "Orders placed", value: "24" },
              { label: "Wishlist items", value: "12" },
              { label: "Loyalty tier", value: "Private" }
            ].map((item) => (
              <div key={item.label} className="rounded-[28px] border border-black/8 bg-white p-5">
                <p className="text-xs uppercase tracking-[0.24em] text-black/40">{item.label}</p>
                <p className="mt-3 font-display text-4xl">{item.value}</p>
              </div>
            ))}
          </div>
          <div className="rounded-[32px] border border-black/8 bg-white/80 p-6">
            <div className="flex items-center justify-between">
              <p className="text-lg font-medium">Order tracking</p>
              <p className="text-xs uppercase tracking-[0.24em] text-black/40">#AN-1048</p>
            </div>
            <div className="mt-6 space-y-4">
              {orderTimeline.map((step) => (
                <div key={step.label} className="flex items-center gap-4 rounded-2xl border border-black/8 p-4">
                  <span
                    className={`h-3 w-3 rounded-full ${
                      step.status === "done"
                        ? "bg-black"
                        : step.status === "active"
                          ? "bg-amber-500"
                          : "bg-black/15"
                    }`}
                  />
                  <div className="flex-1">
                    <p className="font-medium">{step.label}</p>
                    <p className="text-sm text-black/50">{step.date}</p>
                  </div>
                  <span className="text-xs uppercase tracking-[0.24em] text-black/35">{step.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

