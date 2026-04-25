import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { CategoryGrid } from "@/components/category-grid";
import { ProductCard } from "@/components/product-card";
import { SectionHeading } from "@/components/section-heading";
import {
  editorials,
  instagramMoments,
  journal,
  products,
  recommendationRail,
  siteStats
} from "@/lib/data";

export default function HomePage() {
  const newArrivals = products.filter((product) => product.isNew);
  const featured = products.filter((product) => product.isFeatured);

  return (
    <div className="pb-24">
      <section className="mx-auto max-w-7xl px-4 pb-14 pt-6 sm:px-6 lg:px-8">
        <div className="grid gap-4 lg:grid-cols-[1.25fr,0.75fr]">
          <div className="relative min-h-[78vh] overflow-hidden rounded-[36px] bg-black text-white shadow-luxe">
            <Image
              src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1600&q=80"
              alt="Fashion hero"
              fill
              priority
              className="object-cover object-center"
              sizes="(max-width: 1200px) 100vw, 70vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-black/10" />
            <div className="relative flex h-full flex-col justify-between p-8 sm:p-10 lg:p-14">
              <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-white/70">
                <Sparkles className="h-4 w-4" />
                Autumn Winter 2026
              </div>
              <div className="max-w-2xl space-y-6">
                <h1 className="font-display text-6xl leading-[0.92] text-balance sm:text-7xl xl:text-[6.8rem]">
                  Quiet luxury for the modern wardrobe.
                </h1>
                <p className="max-w-xl text-sm leading-7 text-white/75 sm:text-base">
                  Elevated layers, architectural tailoring, and refined essentials designed for
                  daily wear with editorial presence.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/shop"
                    className="rounded-full bg-white px-6 py-3 text-sm uppercase tracking-[0.18em] text-black transition hover:bg-[#f1e6d9]"
                  >
                    Shop Collection
                  </Link>
                  <Link
                    href="/journal"
                    className="rounded-full border border-white/30 px-6 py-3 text-sm uppercase tracking-[0.18em] text-white transition hover:bg-white/10"
                  >
                    Explore Journal
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <div className="grid gap-4">
            <div className="rounded-[36px] border border-black/8 bg-white/70 p-8 backdrop-blur-sm">
              <p className="text-xs uppercase tracking-[0.28em] text-black/40">Signature Services</p>
              <div className="mt-6 space-y-5">
                {[
                  "Same-day dispatch on curated capsule orders",
                  "AI-powered recommendations tailored to recent browsing",
                  "Private client concierge for wardrobe edits and gifting"
                ].map((item) => (
                  <div key={item} className="flex gap-4 border-b border-black/8 pb-5 last:border-b-0">
                    <span className="mt-2 h-2 w-2 rounded-full bg-black" />
                    <p className="text-sm leading-7 text-black/70">{item}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-[36px] border border-black/8 bg-[#efe7dd] p-8">
              <p className="text-xs uppercase tracking-[0.28em] text-black/40">Brand Reach</p>
              <div className="mt-6 grid gap-6 sm:grid-cols-3 lg:grid-cols-1">
                {siteStats.map((stat) => (
                  <div key={stat.label}>
                    <p className="font-display text-4xl text-black">{stat.value}</p>
                    <p className="mt-2 text-sm text-black/55">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="New Arrivals"
          title="Fresh silhouettes cut with precision and softness."
          description="A retail-ready new arrivals rail with pricing, merchandising badges, and luxury image treatments."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Categories"
          title="Designed for women, men, accessories, and statement footwear."
          description="Category blocks act like premium campaign panels rather than commodity filters."
        />
        <div className="mt-10">
          <CategoryGrid />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.75fr,1.25fr] lg:items-end">
          <SectionHeading
            eyebrow="Featured"
            title="Hero products with clearer hierarchy and premium conversion cues."
            description="This section is built to support featured edits, campaign merchandising, and seasonal pushes."
          />
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.24em] text-black/70 transition hover:text-black"
          >
            View all pieces
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-4 lg:grid-cols-2">
          {editorials.map((story) => (
            <div key={story.id} className="group relative min-h-[620px] overflow-hidden rounded-[36px]">
              <Image
                src={story.image}
                alt={story.title}
                fill
                className="object-cover transition duration-700 group-hover:scale-105"
                sizes="(max-width: 1200px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 p-8 text-white sm:p-10">
                <p className="text-xs uppercase tracking-[0.28em] text-white/65">Lookbook</p>
                <h3 className="mt-4 max-w-xl font-display text-4xl sm:text-5xl">{story.title}</h3>
                <p className="mt-4 max-w-lg text-sm leading-7 text-white/75 sm:text-base">
                  {story.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[0.85fr,1.15fr]">
          <div className="rounded-[36px] border border-black/8 bg-[#f0e7dc] p-8">
            <p className="text-xs uppercase tracking-[0.28em] text-black/40">Smart commerce</p>
            <h2 className="mt-4 font-display text-4xl text-balance sm:text-5xl">
              Built for recommendations, retention, and premium clienteling.
            </h2>
            <div className="mt-8 space-y-4">
              {recommendationRail.map((item) => (
                <div key={item} className="rounded-[24px] border border-black/8 bg-white/70 px-5 py-4">
                  <p className="text-sm leading-7 text-black/65">{item}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {products.slice(0, 2).map((product) => (
              <div key={product.id} className="overflow-hidden rounded-[30px] border border-black/8 bg-white/80">
                <div className="relative aspect-[4/5]">
                  <Image
                    src={product.images[1] ?? product.images[0]}
                    alt={product.name}
                    fill
                    className="object-cover"
                    sizes="50vw"
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs uppercase tracking-[0.24em] text-black/40">Recently viewed</p>
                  <h3 className="mt-3 font-display text-3xl">{product.name}</h3>
                  <p className="mt-2 text-sm leading-7 text-black/60">{product.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-6 rounded-[36px] border border-black/8 bg-black px-6 py-10 text-white sm:px-10 lg:grid-cols-[1fr,0.7fr] lg:items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-white/50">Journal</p>
            <h2 className="mt-4 font-display text-4xl text-balance sm:text-5xl">
              Editorial commerce needs more than products. It needs a point of view.
            </h2>
          </div>
          <p className="text-sm leading-7 text-white/70 sm:text-base">
            The journal supports style storytelling, SEO growth, richer campaign launches, and a
            stronger luxury brand voice.
          </p>
        </div>
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {journal.map((story) => (
            <article key={story.id} className="overflow-hidden rounded-[28px] border border-black/8 bg-white/80">
              <div className="relative aspect-[16/10]">
                <Image src={story.image} alt={story.title} fill className="object-cover" sizes="50vw" />
              </div>
              <div className="space-y-3 p-6">
                <p className="text-xs uppercase tracking-[0.28em] text-black/40">{story.category}</p>
                <h3 className="font-display text-3xl text-black">{story.title}</h3>
                <p className="text-sm leading-7 text-black/65">{story.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Instagram"
          title="Social moments, framed with the same restraint as the storefront."
          description="This gallery is ready for live feed integration or CMS-managed campaign imagery."
        />
        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {instagramMoments.map((image, index) => (
            <div key={image} className="relative aspect-square overflow-hidden rounded-[28px]">
              <Image
                src={image}
                alt={`Editorial social moment ${index + 1}`}
                fill
                className="object-cover transition duration-700 hover:scale-105"
                sizes="25vw"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="rounded-[36px] border border-black/8 bg-[#f0e7dc] px-6 py-10 text-center sm:px-10">
          <p className="text-xs uppercase tracking-[0.28em] text-black/40">Newsletter</p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl">Receive private drops and seasonal edits.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-black/60 sm:text-base">
            Designed for brand growth, CRM capture, and premium client retention.
          </p>
          <div className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row">
            <input
              type="email"
              placeholder="Email address"
              className="h-14 flex-1 rounded-full border border-black/10 bg-white px-6 text-sm outline-none ring-0 placeholder:text-black/35"
            />
            <button className="h-14 rounded-full bg-black px-8 text-sm uppercase tracking-[0.2em] text-white">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
