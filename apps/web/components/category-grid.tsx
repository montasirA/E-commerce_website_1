import Image from "next/image";
import Link from "next/link";
import { categories } from "@/lib/data";

export function CategoryGrid() {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {categories.map((category) => (
        <Link
          key={category.id}
          href="/shop"
          className="group relative min-h-[420px] overflow-hidden rounded-[28px]"
        >
          <Image
            src={category.image}
            alt={category.name}
            fill
            className="object-cover transition duration-700 group-hover:scale-105"
            sizes="(max-width: 1200px) 50vw, 25vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 text-white">
            <p className="font-display text-3xl">{category.name}</p>
            <p className="mt-2 max-w-xs text-sm leading-6 text-white/75">{category.description}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}

