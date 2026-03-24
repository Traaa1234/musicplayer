function App() {
  const products = [
    {
      name: 'Scissor Lift',
      image: '/assets/scissor-lift-user.png',
      alt: 'Scissor lift platform',
      description:
        'Safe vertical access for maintenance, installation, and warehouse operations.',
    },
    {
      name: 'Walkie Stacker',
      image: '/assets/walkie-stacker.png',
      alt: 'Walkie stacker machine',
      description:
        'Compact electric stacking with smooth controls and high maneuverability.',
    },
    {
      name: 'Electric Pallet Jack',
      image: '/assets/electric-pallet-jack.png',
      alt: 'Electric pallet jack',
      description:
        'Efficient horizontal transport for demanding warehouse and loading cycles.',
    },
    {
      name: 'Manual Pallet Jack',
      image: '/assets/manual-pallet-jack.png',
      alt: 'Manual pallet jack',
      description:
        'Durable and low-maintenance handling solution for everyday pallet movement.',
    },
  ]

  const gallery = [
    {
      image: '/assets/industrial-equipment.jpg',
      alt: 'Industrial lifting environment',
    },
    {
      image: '/assets/distribution-center.jpg',
      alt: 'Distribution center yard',
    },
    {
      image: '/assets/scissor-lift-user.png',
      alt: 'Scissor lift close-up',
    },
    {
      image: '/assets/walkie-stacker.png',
      alt: 'Walkie stacker close-up',
    },
  ]

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex w-[92%] max-w-6xl items-center justify-between gap-6 py-4">
          <a href="#" className="text-lg font-extrabold tracking-tight text-white">
            LiftPro Equipment
          </a>
          <nav className="hidden items-center gap-5 text-sm text-slate-300 md:flex">
            <a className="transition hover:text-white" href="#products">
              Products
            </a>
            <a className="transition hover:text-white" href="#about">
              Why Us
            </a>
            <a className="transition hover:text-white" href="#gallery">
              Gallery
            </a>
            <a className="transition hover:text-white" href="#contact">
              Contact
            </a>
          </nav>
          <a
            href="#contact"
            className="rounded-lg bg-red-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-800"
          >
            Request Quote
          </a>
        </div>
      </header>

      <main>
        <section className="relative isolate overflow-hidden">
          <img
            src="/assets/warehouse-hero.jpg"
            alt="Warehouse and lifting equipment"
            className="absolute inset-0 -z-20 h-full w-full object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950/90 via-slate-950/75 to-slate-950/50" />
          <div className="mx-auto w-[92%] max-w-6xl py-24 md:py-28">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-300">
              Professional E-Commerce Supplier
            </p>
            <h1 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">
              Reliable Lifting Equipment for Modern Warehouses
            </h1>
            <p className="mt-5 max-w-2xl text-base text-slate-200 md:text-lg">
              Source premium scissor lifts, walkie stackers, electric pallet jacks, and manual
              pallet jacks from one trusted partner.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#products"
                className="rounded-lg bg-red-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-800"
              >
                Browse Equipment
              </a>
              <a
                href="#contact"
                className="rounded-lg border border-white/60 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Talk to Sales
              </a>
            </div>
          </div>
        </section>

        <section className="border-y border-slate-700 bg-slate-900">
          <div className="mx-auto grid w-[92%] max-w-6xl grid-cols-2 gap-3 py-4 md:grid-cols-4">
            {['Scissor Lifts', 'Walkie Stackers', 'Electric Pallet Jacks', 'Manual Pallet Jacks'].map(
              (tag) => (
                <div
                  key={tag}
                  className="rounded-full border border-slate-700 bg-slate-800 px-3 py-2 text-center text-sm text-slate-200"
                >
                  {tag}
                </div>
              )
            )}
          </div>
        </section>

        <section id="products" className="py-20">
          <div className="mx-auto w-[92%] max-w-6xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-red-700">
              Featured Products
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Built for Daily Industrial Performance
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {products.map((product) => (
                <article
                  key={product.name}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                >
                  <img src={product.image} alt={product.alt} className="h-56 w-full object-cover" />
                  <div className="p-4">
                    <h3 className="text-lg font-bold text-slate-900">{product.name}</h3>
                    <p className="mt-2 text-sm text-slate-600">{product.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="bg-slate-950 py-20 text-white">
          <div className="mx-auto grid w-[92%] max-w-6xl items-center gap-8 lg:grid-cols-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-rose-400">
                Why Buyers Choose LiftPro
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Commercial-Grade Equipment Backed by Real Support
              </h2>
              <ul className="mt-5 space-y-3 text-slate-300">
                <li>Fast quote turnaround for bulk and repeat orders</li>
                <li>Quality-checked equipment before dispatch</li>
                <li>Responsive pre-sales and after-sales assistance</li>
                <li>Competitive wholesale pricing for e-commerce growth</li>
              </ul>
            </div>
            <img
              src="/assets/logistics-team.jpg"
              alt="Warehouse logistics team"
              className="h-80 w-full rounded-2xl object-cover"
            />
          </div>
        </section>

        <section id="gallery" className="py-20">
          <div className="mx-auto w-[92%] max-w-6xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-red-700">
              Operations Gallery
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Equipment in Real Warehouse Environments
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {gallery.map((item) => (
                <img
                  key={item.alt}
                  src={item.image}
                  alt={item.alt}
                  className="h-56 w-full rounded-xl border border-slate-200 object-cover"
                />
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="bg-gradient-to-b from-slate-50 to-indigo-50 py-20">
          <div className="mx-auto grid w-[92%] max-w-6xl gap-7 lg:grid-cols-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-red-700">
                Start Your Order
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Need Pricing or Bulk Supply Details?
              </h2>
              <p className="mt-4 text-slate-600">
                Send your equipment list and target quantity. Our team will reply with a tailored
                quote.
              </p>
            </div>
            <form className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <label className="grid gap-1 text-sm font-semibold text-slate-800">
                Company Name
                <input
                  type="text"
                  placeholder="Your company"
                  className="rounded-lg border border-slate-300 px-3 py-2 font-normal outline-none focus:border-red-600"
                />
              </label>
              <label className="grid gap-1 text-sm font-semibold text-slate-800">
                Email
                <input
                  type="email"
                  placeholder="name@company.com"
                  className="rounded-lg border border-slate-300 px-3 py-2 font-normal outline-none focus:border-red-600"
                />
              </label>
              <label className="grid gap-1 text-sm font-semibold text-slate-800">
                Product Requirement
                <textarea
                  rows="4"
                  placeholder="Example: 6 electric pallet jacks + 3 walkie stackers"
                  className="rounded-lg border border-slate-300 px-3 py-2 font-normal outline-none focus:border-red-600"
                />
              </label>
              <button
                type="button"
                className="rounded-lg bg-red-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-800"
              >
                Request Quote
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex w-[92%] max-w-6xl flex-col items-center justify-between gap-2 py-6 text-sm text-slate-600 md:flex-row">
          <p>© 2026 LiftPro Equipment. All rights reserved.</p>
          <p>Scissor Lifts | Walkie Stackers | Electric & Manual Pallet Jacks</p>
        </div>
      </footer>
    </div>
  )
}

export default App
