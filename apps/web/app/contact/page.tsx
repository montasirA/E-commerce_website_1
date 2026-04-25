export default function ContactPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[0.9fr,1.1fr]">
        <div className="rounded-[36px] border border-black/8 bg-black p-8 text-white sm:p-10">
          <p className="text-xs uppercase tracking-[0.28em] text-white/50">Contact</p>
          <h1 className="mt-4 font-display text-5xl">Client services</h1>
          <div className="mt-8 space-y-5 text-sm leading-7 text-white/75">
            <p>For sizing, shipping, wholesale, gifting, or concierge requests, the support layer is already designed to feel premium and calm.</p>
            <p>Studio line: +880 1700 000000</p>
            <p>Email: care@ateliernoir.co</p>
            <p>Dhaka, London, Paris, and online worldwide.</p>
          </div>
        </div>
        <form className="rounded-[36px] border border-black/8 bg-white/80 p-8 sm:p-10">
          <div className="grid gap-4 sm:grid-cols-2">
            {["Name", "Email", "Order number", "Subject"].map((field) => (
              <input
                key={field}
                type="text"
                placeholder={field}
                className="h-14 rounded-full border border-black/10 bg-[#f8f4ee] px-5 text-sm outline-none placeholder:text-black/35"
              />
            ))}
          </div>
          <textarea
            placeholder="Your message"
            className="mt-4 min-h-36 w-full rounded-[28px] border border-black/10 bg-[#f8f4ee] px-5 py-4 text-sm outline-none placeholder:text-black/35"
          />
          <button className="mt-4 h-14 rounded-full bg-black px-8 text-sm uppercase tracking-[0.2em] text-white">
            Send message
          </button>
        </form>
      </div>
    </section>
  );
}

