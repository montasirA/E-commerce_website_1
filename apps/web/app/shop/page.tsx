import { ProductCard } from "@/components/product-card";
import { filters, products } from "@/lib/data";

export default function ShopPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-8 xl:grid-cols-[300px,1fr]">
        <aside className="h-fit rounded-[30px] border border-black/8 bg-white/70 p-6">
          <p className="text-xs uppercase tracking-[0.28em] text-black/40">Refine</p>
          <div className="mt-6 space-y-6">
            <div>
              <p className="text-sm font-medium">Category</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {["Women", "Men", "Kids", "Accessories", "Shoes"].map((item) => (
                  <button
                    key={item}
                    className="rounded-full border border-black/10 px-4 py-2 text-xs uppercase tracking-[0.18em] text-black/70 transition hover:border-black"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-medium">Sizes</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {filters.sizes.map((item) => (
                  <button
                    key={item}
                    className="min-w-10 rounded-full border border-black/10 px-3 py-2 text-xs uppercase tracking-[0.18em] text-black/70 transition hover:border-black"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-medium">Colors</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {filters.colors.map((item) => (
                  <button
                    key={item}
                    className="rounded-full border border-black/10 px-4 py-2 text-xs uppercase tracking-[0.18em] text-black/70 transition hover:border-black"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium">Price</p>
                <span className="text-xs text-black/45">$80 - $600</span>
              </div>
              <div className="mt-4 h-2 rounded-full bg-black/10">
                <div className="h-2 w-2/3 rounded-full bg-black" />
              </div>
            </div>
            <div>
              <p className="text-sm font-medium">Sort</p>
              <div className="mt-3 space-y-2">
                {filters.sort.map((item) => (
                  <label
                    key={item}
                    className="flex items-center justify-between rounded-2xl border border-black/8 px-4 py-3 text-sm text-black/70"
                  >
                    {item}
                    <input type="radio" name="sort" className="h-4 w-4 accent-black" />
                  </label>
                ))}
              </div>
            </div>
          </div>
        </aside>
        <div>
          <div className="flex flex-col gap-4 rounded-[30px] border border-black/8 bg-black p-6 text-white md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-white/55">Collection</p>
              <h1 className="mt-3 font-display text-5xl">Autumn Winter edits</h1>
            </div>
            <p className="max-w-xl text-sm leading-7 text-white/70">
              Advanced filtering, search-ready merchandising, wishlist hooks, and premium catalog rhythm.
            </p>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

