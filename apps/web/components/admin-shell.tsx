import { adminMetrics, adminOrders, adminProducts } from "@/lib/data";

export function AdminShell() {
  return (
    <div className="grid gap-6 xl:grid-cols-[260px,1fr]">
      <aside className="rounded-[28px] border border-black/8 bg-[#f0e7dc] p-6">
        <p className="text-xs uppercase tracking-[0.24em] text-black/40">Operations</p>
        <div className="mt-6 space-y-3 text-sm text-black/70">
          {[
            "Dashboard",
            "Products",
            "Orders",
            "Customers",
            "Inventory",
            "Coupons",
            "Reviews",
            "Banners",
            "Payments"
          ].map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-black/8 bg-white/75 px-4 py-3 transition hover:border-black/20"
            >
              {item}
            </div>
          ))}
        </div>
      </aside>
      <div className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {adminMetrics.map((metric) => (
            <div key={metric.label} className="rounded-[28px] border border-black/8 bg-white p-5">
              <p className="text-xs uppercase tracking-[0.24em] text-black/40">{metric.label}</p>
              <p className="mt-3 font-display text-4xl text-black">{metric.value}</p>
              <p className="mt-2 text-sm text-emerald-700">{metric.change} vs last period</p>
            </div>
          ))}
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-[28px] border border-black/8 bg-white p-6">
            <div className="flex items-center justify-between">
              <p className="text-lg font-medium text-black">Recent orders</p>
              <p className="text-xs uppercase tracking-[0.24em] text-black/40">Live</p>
            </div>
            <div className="mt-5 space-y-4">
              {adminOrders.map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between rounded-2xl border border-black/8 px-4 py-4"
                >
                  <div>
                    <p className="font-medium">{order.id}</p>
                    <p className="text-sm text-black/50">{order.customer}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{order.total}</p>
                    <p className="text-sm text-black/50">{order.status}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[28px] border border-black/8 bg-white p-6">
            <div className="flex items-center justify-between">
              <p className="text-lg font-medium text-black">Inventory overview</p>
              <p className="text-xs uppercase tracking-[0.24em] text-black/40">SKU</p>
            </div>
            <div className="mt-5 space-y-4">
              {adminProducts.map((product) => (
                <div
                  key={product.sku}
                  className="flex items-center justify-between rounded-2xl border border-black/8 px-4 py-4"
                >
                  <div>
                    <p className="font-medium">{product.name}</p>
                    <p className="text-sm text-black/50">{product.sku}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{product.stock} units</p>
                    <p className="text-sm text-black/50">{product.status}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

