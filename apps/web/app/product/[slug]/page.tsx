import Image from "next/image";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

export default async function ProductPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = products.find((entry) => entry.slug === slug);

  if (!product) {
    notFound();
  }

  const related = products.filter((entry) => entry.id !== product.id).slice(0, 3);

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[1.1fr,0.9fr]">
        <div className="grid gap-4 md:grid-cols-[120px,1fr]">
          <div className="order-2 flex gap-3 md:order-1 md:flex-col">
            {product.images.map((image) => (
              <div key={image} className="relative aspect-[3/4] flex-1 overflow-hidden rounded-[24px]">
                <Image src={image} alt={product.name} fill className="object-cover" sizes="120px" />
              </div>
            ))}
          </div>
          <div className="relative order-1 aspect-[4/5] overflow-hidden rounded-[32px] bg-white shadow-luxe md:order-2">
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover transition duration-700 hover:scale-110"
              sizes="(max-width: 1200px) 100vw, 50vw"
            />
          </div>
        </div>
        <div className="space-y-7">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-black/40">{product.category}</p>
            <h1 className="mt-3 font-display text-5xl text-balance sm:text-6xl">{product.name}</h1>
            <p className="mt-4 max-w-xl text-sm leading-7 text-black/65 sm:text-base">
              {product.description}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <p className="text-2xl font-medium text-black">{formatCurrency(product.price)}</p>
            {product.previousPrice ? (
              <p className="text-lg text-black/35 line-through">
                {formatCurrency(product.previousPrice)}
              </p>
            ) : null}
            <span className="rounded-full bg-[#efe7dd] px-3 py-1 text-xs uppercase tracking-[0.24em] text-black/55">
              {product.rating} rating
            </span>
          </div>
          <div className="space-y-3">
            <p className="text-sm font-medium">Color</p>
            <div className="flex flex-wrap gap-2">
              {product.colors.map((color) => (
                <button
                  key={color}
                  className="rounded-full border border-black/10 px-4 py-2 text-xs uppercase tracking-[0.18em] text-black/75 transition hover:border-black"
                >
                  {color}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium">Size</p>
              <button className="text-xs uppercase tracking-[0.24em] text-black/45">Size guide</button>
            </div>
            <div className="grid grid-cols-4 gap-3 sm:grid-cols-6">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  className="rounded-2xl border border-black/10 px-4 py-3 text-sm text-black transition hover:border-black"
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
          <div className="rounded-[28px] border border-black/8 bg-white/80 p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium">Availability</p>
              <p className="text-sm text-emerald-700">{product.stock} units in stock</p>
            </div>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <button className="h-14 flex-1 rounded-full bg-black text-sm uppercase tracking-[0.2em] text-white">
                Add to cart
              </button>
              <button className="h-14 rounded-full border border-black/10 px-6 text-sm uppercase tracking-[0.2em] text-black">
                Save to wishlist
              </button>
            </div>
          </div>
          <div className="rounded-[28px] border border-black/8 bg-[#f0e7dc] p-6">
            <p className="text-sm font-medium">Product details</p>
            <div className="mt-4 space-y-3 text-sm leading-7 text-black/65">
              {product.details.map((detail) => (
                <p key={detail}>{detail}</p>
              ))}
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-[28px] border border-black/8 bg-white p-5">
              <p className="text-sm font-medium">Client reviews</p>
              <p className="mt-2 font-display text-4xl">{product.rating}</p>
              <p className="text-sm text-black/55">{product.reviews} verified reviews</p>
            </div>
            <div className="rounded-[28px] border border-black/8 bg-white p-5">
              <p className="text-sm font-medium">Recommendation engine</p>
              <p className="mt-2 text-sm leading-7 text-black/60">
                AI-ready placement for complementary pieces based on browsing and cart behavior.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-20">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-black/40">Related products</p>
            <h2 className="mt-3 font-display text-4xl">You may also like</h2>
          </div>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {related.map((entry) => (
            <ProductCard key={entry.id} product={entry} />
          ))}
        </div>
      </div>
    </section>
  );
}
