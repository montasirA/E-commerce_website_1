import Image from "next/image";
import { journal } from "@/lib/data";

export default function JournalPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-[36px] border border-black/8 bg-black px-6 py-10 text-white sm:px-10">
        <p className="text-xs uppercase tracking-[0.28em] text-white/50">Style journal</p>
        <h1 className="mt-4 max-w-3xl font-display text-5xl text-balance sm:text-6xl">
          A fashion brand grows faster when commerce and editorial move together.
        </h1>
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {journal.map((story) => (
          <article key={story.id} className="overflow-hidden rounded-[30px] border border-black/8 bg-white/80">
            <div className="relative aspect-[16/10]">
              <Image src={story.image} alt={story.title} fill className="object-cover" sizes="50vw" />
            </div>
            <div className="p-6">
              <p className="text-xs uppercase tracking-[0.24em] text-black/40">{story.category}</p>
              <h2 className="mt-4 font-display text-4xl">{story.title}</h2>
              <p className="mt-4 text-sm leading-7 text-black/65">{story.excerpt}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

