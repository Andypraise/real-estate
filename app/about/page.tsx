

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#f8faff]">
      
{/* About Hero */}
<section className="relative min-h-[600px] overflow-hidden">
  {/* Background Image */}
  <div
    className="absolute inset-0 bg-cover bg-center"
    style={{
      backgroundImage:
        "url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=2200&q=85')",
      backgroundPosition: "center 45%",
    }}
  />

  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-slate-950/60" />

  {/* Gradient Overlay */}
  <div className="absolute inset-0 bg-linear-to-r from-slate-950 via-slate-950/70 to-transparent" />

  {/* Content */}
  <div className="relative mx-auto flex min-h-[600px] max-w-7xl items-center px-5 pt-20 lg:px-8">
    <div className="max-w-6xl">
      <div className="mb-4 h-1 w-12 bg-[#e39b55]" />

      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white">
        About LandHaven
      </p>

      <h1 className="mt-3 max-w-2xl font-serif text-4xl font-bold text-emerald-500 sm:text-5xl md:text-6xl">
        Helping you find land for your future.
      </h1>

      <p className="mt-5 max-w-2xl text-sm leading-7 text-white/90">
        We connect individuals, families and investors with land
        opportunities in strategic locations across Nigeria.
      </p>
    </div>
  </div>
</section>
      {/* About */}
      <section className="mx-auto max-w-6xl px-5 py-24">
        <div className="grid items-center gap-14 md:grid-cols-2">
          <div className="rounded-2xl bg-[#edf3ff] p-4">
            <img
              src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=85"
              alt="LandHaven property"
              className="h-[400px] w-full rounded-xl object-cover"
            />
          </div>

          <div>
            <div className="mb-4 h-1 w-12 bg-[#e39b55]" />

            <h2 className="font-serif text-3xl font-bold  text-emerald-500">
              Who We Are
            </h2>

            <p className="mt-6 text-sm leading-7 text-slate-500">
              LandHaven is a real estate platform focused on making land
              discovery easier for buyers looking for residential,
              commercial, agricultural and other property opportunities.
            </p>

            <p className="mt-5 text-sm leading-7 text-slate-500">
              We believe finding land should not be complicated. Our platform
              gives customers a convenient way to explore properties, compare
              options and contact property representatives.
            </p>

            <p className="mt-5 text-sm leading-7 text-slate-500">
              Our long-term goal is to build a trusted property marketplace
              where buyers can discover opportunities with greater
              transparency and confidence.
            </p>
          </div>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="bg-white px-5 py-24">
        <div className="mx-auto grid max-w-6xl gap-7 md:grid-cols-2">
          <div className="rounded-2xl  bg-emerald-500 p-8 text-white sm:p-10">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-200">
              Our Mission
            </span>

            <h2 className="mt-5 text-2xl font-bold">
              Making land ownership easier.
            </h2>

            <p className="mt-5 text-sm leading-7 text-blue-100">
              We want to simplify the process of discovering land by providing
              useful property information and connecting buyers with the right
              people.
            </p>
          </div>

          <div className="rounded-2xl bg-[#f1f5fc] p-8 sm:p-10">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#e39b55]">
              Our Vision
            </span>

            <h2 className="mt-5 text-2xl font-bold  text-emerald-500">
              A trusted property marketplace.
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-500">
              We envision a platform where people can easily discover
              property opportunities and make informed decisions about their
              real estate goals.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-6xl px-5 py-24">
        <div className="text-center">
          <div className="mx-auto mb-4 h-1 w-12  bg-emerald-500" />

          <h2 className="font-serif text-3xl font-bold  text-emerald-400">
            Our Core Values
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-500">
            The principles that guide how we serve our customers.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: "Integrity",
              text: "We value honesty and straightforward communication.",
            },
            {
              title: "Transparency",
              text: "We aim to provide clear information about every property.",
            },
            {
              title: "Customer First",
              text: "We put the needs and experience of our customers first.",
            },
            {
              title: "Excellence",
              text: "We continuously improve the way customers discover property.",
            },
          ].map((value) => (
            <div
              key={value.title}
              className="rounded-2xl bg-white p-7 shadow-sm"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full  bg-emerald-500 text-sm font-bold text-white">
                ✓
              </div>

              <h3 className="mt-5 font-bold text-[#17213a]">
                {value.title}
              </h3>

              <p className="mt-3 text-xs leading-6 text-slate-400">
                {value.text}
              </p>
            </div>
          ))}
        </div>
      </section>

    
    </main>
  );
}