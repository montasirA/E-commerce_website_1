import { cartItems } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

export default function CartPage() {
  const subtotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[1fr,380px]">
        <div className="rounded-[32px] border border-black/8 bg-white/80 p-6 sm:p-8">
          <p className="text-xs uppercase tracking-[0.28em] text-black/40">Shopping bag</p>
          <h1 className="mt-3 font-display text-5xl">Your selections</h1>
          <div className="mt-8 space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-4 rounded-[28px] border border-black/8 bg-[#f8f4ee] p-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="font-medium text-black">{item.name}</p>
                  <p className="mt-1 text-sm text-black/55">
                    {item.color} / {item.size}
                  </p>
                </div>
                <div className="flex items-center gap-5">
                  <p className="text-sm text-black/55">Qty {item.quantity}</p>
                  <p className="font-medium">{formatCurrency(item.price)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="h-fit rounded-[32px] border border-black/8 bg-black p-6 text-white">
          <p className="text-xs uppercase tracking-[0.28em] text-white/50">Summary</p>
          <div className="mt-6 space-y-4 text-sm">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>{formatCurrency(25)}</span>
            </div>
            <div className="flex justify-between">
              <span>Discount</span>
              <span>-{formatCurrency(30)}</span>
            </div>
            <div className="border-t border-white/10 pt-4 text-base font-medium">
              <div className="flex justify-between">
                <span>Total</span>
                <span>{formatCurrency(subtotal - 5)}</span>
              </div>
            </div>
          </div>
          <input
            type="text"
            placeholder="Coupon code"
            className="mt-8 h-14 w-full rounded-full border border-white/15 bg-white/10 px-5 text-sm outline-none placeholder:text-white/40"
          />
          <button className="mt-3 h-14 w-full rounded-full bg-white text-sm uppercase tracking-[0.2em] text-black">
            Apply code
          </button>
          <a
            href="/checkout"
            className="mt-6 flex h-14 items-center justify-center rounded-full bg-[#d8c7af] text-sm uppercase tracking-[0.2em] text-black"
          >
            Checkout securely
          </a>
        </div>
      </div>
    </section>
  );
}

