import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import { Product } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      href={`/product/${product.slug}`}
      className="group block overflow-hidden rounded-[28px] border border-black/8 bg-white/70 shadow-[0_8px_40px_rgba(18,18,18,0.05)]"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className="object-cover transition duration-700 group-hover:scale-[1.04]"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <button
          aria-label="Add to wishlist"
          className="absolute right-4 top-4 rounded-full border border-white/20 bg-black/30 p-2 text-white backdrop-blur-md transition hover:bg-black"
        >
          <Heart className="h-4 w-4" />
        </button>
        {product.isNew ? (
          <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-[10px] uppercase tracking-[0.24em] text-black">
            New
          </span>
        ) : null}
      </div>
      <div className="space-y-3 px-5 py-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-medium text-black">{product.name}</p>
            <p className="mt-1 text-sm text-black/55">{product.subtitle}</p>
          </div>
          <p className="text-sm font-medium text-black">{formatCurrency(product.price)}</p>
        </div>
        <div className="flex items-center justify-between text-xs uppercase tracking-[0.22em] text-black/40">
          <span>{product.category}</span>
          <span>{product.reviews} reviews</span>
        </div>
      </div>
    </Link>
  );
}

