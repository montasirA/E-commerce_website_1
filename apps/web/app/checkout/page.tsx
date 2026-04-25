export default function CheckoutPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[1fr,420px]">
        <div className="space-y-6">
          <div className="rounded-[32px] border border-black/8 bg-white/80 p-6 sm:p-8">
            <p className="text-xs uppercase tracking-[0.28em] text-black/40">Checkout</p>
            <h1 className="mt-3 font-display text-5xl">Secure payment</h1>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {["First name", "Last name", "Email", "Phone", "City", "Postal code"].map((field) => (
                <input
                  key={field}
                  type="text"
                  placeholder={field}
                  className="h-14 rounded-full border border-black/10 bg-[#f8f4ee] px-5 text-sm outline-none placeholder:text-black/35"
                />
              ))}
            </div>
            <textarea
              placeholder="Delivery address"
              className="mt-4 min-h-32 w-full rounded-[24px] border border-black/10 bg-[#f8f4ee] px-5 py-4 text-sm outline-none placeholder:text-black/35"
            />
          </div>
          <div className="rounded-[32px] border border-black/8 bg-white/80 p-6 sm:p-8">
            <p className="text-sm font-medium">Payment method</p>
            <div className="mt-4 grid gap-3">
              {["Stripe card payment", "SSLCommerz gateway", "Cash on delivery"].map((item) => (
                <label
                  key={item}
                  className="flex items-center justify-between rounded-2xl border border-black/8 px-5 py-4 text-sm"
                >
                  {item}
                  <input type="radio" name="payment" className="h-4 w-4 accent-black" />
                </label>
              ))}
            </div>
          </div>
        </div>
        <div className="h-fit rounded-[32px] border border-black/8 bg-black p-6 text-white">
          <p className="text-xs uppercase tracking-[0.28em] text-white/50">Order review</p>
          <div className="mt-6 space-y-4 text-sm text-white/75">
            <div className="flex justify-between">
              <span>Draped Wool Coat</span>
              <span>$420</span>
            </div>
            <div className="flex justify-between">
              <span>Atelier Leather Tote</span>
              <span>$360</span>
            </div>
            <div className="border-t border-white/10 pt-4">
              <div className="flex justify-between text-base font-medium text-white">
                <span>Total</span>
                <span>$775</span>
              </div>
            </div>
          </div>
          <button className="mt-8 h-14 w-full rounded-full bg-[#d8c7af] text-sm uppercase tracking-[0.2em] text-black">
            Complete order
          </button>
          <p className="mt-4 text-xs leading-6 text-white/45">
            Production hook point for Stripe Elements, SSLCommerz session creation, and fraud checks.
          </p>
        </div>
      </div>
    </section>
  );
}

