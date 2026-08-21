export default function Hero() {
  return (
    <section className="relative flex min-h-[760px] items-center overflow-hidden bg-slate-950">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=2200&q=85')",
        }}
      />

      <div className="absolute inset-0 bg-slate-950/65" />
      <div className="absolute inset-0 bg-linear-to-r from-slate-950 via-slate-950/70 to-transparent" />

      <div className="relative mx-auto w-full max-w-7xl px-6 pt-24 lg:px-8">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-sm font-medium text-emerald-300 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Find land you can call your own
          </div>

          <h1 className="text-5xl font-black leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Find Land.
            <br />
            <span className="text-emerald-400">Build Your Future.</span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
            Discover quality land in strategic locations across Nigeria.
            Explore properties, compare opportunities and take the first step
            toward owning land.
          </p>

          {/* Search */}
          <div className="mt-10 max-w-3xl rounded-2xl border border-white/10 bg-white/10 p-3 shadow-2xl backdrop-blur-xl">
            <div className="flex flex-col gap-3 md:flex-row">
              <div className="flex flex-1 items-center rounded-xl bg-white px-5 py-4">
                <span className="mr-3 text-lg"></span>

                <input
                  type="text"
                  placeholder="Search location..."
                  className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
                />
              </div>

              <select className="rounded-xl bg-white px-5 py-4 text-sm text-slate-700 outline-none">
                <option>Property Type</option>
                <option>Residential</option>
                <option>Commercial</option>
                <option>Industrial</option>
                <option>Agricultural</option>
              </select>

              <button className="rounded-xl bg-emerald-500 px-7 py-4 font-bold text-white cursor-p transition hover:bg-emerald-400">
                Search
              </button>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-8 text-sm text-slate-300">
            <div>
              <strong className="block text-2xl font-bold text-white">
                100+
              </strong>
              Properties
            </div>

            <div>
              <strong className="block text-2xl font-bold text-white">
                15+
              </strong>
              Locations
            </div>

            <div>
              <strong className="block text-2xl font-bold text-white">
                500+
              </strong>
              Happy Clients
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}