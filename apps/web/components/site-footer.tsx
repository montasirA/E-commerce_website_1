import Link from "next/link";

const columns = [
  {
    title: "Shop",
    links: ["New Arrivals", "Women", "Men", "Accessories"]
  },
  {
    title: "Support",
    links: ["Contact", "Shipping", "Returns", "Order Tracking"]
  },
  {
    title: "Company",
    links: ["Journal", "Lookbook", "Careers", "Sustainability"]
  }
];

export function SiteFooter() {
  return (
    <footer className="border-t border-black/10 bg-[#efe7dd]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.2fr_repeat(3,1fr)] lg:px-8">
        <div className="space-y-4">
          <p className="font-display text-2xl tracking-[0.2em]">ATELIER NOIR</p>
          <p className="max-w-sm text-sm leading-6 text-black/65">
            A luxury-ready commerce foundation for fashion brands that want editorial calm,
            premium product storytelling, and serious retail structure.
          </p>
        </div>
        {columns.map((column) => (
          <div key={column.title} className="space-y-4">
            <p className="text-xs uppercase tracking-[0.24em] text-black/45">{column.title}</p>
            <div className="space-y-3 text-sm text-black/75">
              {column.links.map((link) => (
                <Link key={link} href="#" className="block transition hover:text-black">
                  {link}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </footer>
  );
}

