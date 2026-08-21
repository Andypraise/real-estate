import FeaturedProperties from "@/components/FeaturedProperties";
import Hero from "@/components/Hero";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Hero />
      <FeaturedProperties />

      {/* Why Choose Us */}
      <section className="px-6 py-24 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-emerald-700">
              Why Choose Us
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Making land ownership simple and transparent.
            </h2>

            <p className="mt-5 text-lg leading-8 text-slate-600">
              We help you discover land in promising locations while giving you
              the information and support you need before making a decision.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                number: "01",
                title: "Verified Properties",
                text: "Explore properties with clear listing information and documentation details.",
              },
              {
                number: "02",
                title: "Strategic Locations",
                text: "Discover land in developing and established locations with investment potential.",
              },
              {
                number: "03",
                title: "Transparent Process",
                text: "Get clear property information and guidance throughout the buying process.",
              },
              {
                number: "04",
                title: "Expert Support",
                text: "Speak with our team whenever you need help with a property or inspection.",
              },
            ].map((item) => (
              <div
                key={item.number}
                className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="text-sm font-bold text-emerald-700">
                  {item.number}
                </span>

                <h3 className="mt-5 text-xl font-bold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-slate-950 px-6 py-24 text-white lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-400">
              Simple Process
            </p>

            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              How it works
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-slate-400">
              From discovering your property to completing your purchase, we
              make the process straightforward.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-4">
            {[
              [
                "01",
                "Find Land",
                "Browse available properties and find one that fits your needs.",
              ],
              [
                "02",
                "Schedule Inspection",
                "Arrange a physical inspection of the property.",
              ],
              [
                "03",
                "Verify",
                "Review the property information and relevant documentation.",
              ],
              [
                "04",
                "Purchase",
                "Complete the necessary process and begin your ownership journey.",
              ],
            ].map(([number, title, text]) => (
              <div key={number} className="relative text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-emerald-500/40 bg-emerald-500/10 text-lg font-bold text-emerald-400">
                  {number}
                </div>

                <h3 className="mt-6 text-xl font-bold">{title}</h3>

                <p className="mt-3 leading-7 text-slate-400">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24 lg:px-20">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-emerald-700 px-8 py-16 text-center text-white shadow-xl sm:px-12">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-200">
            Your Future Starts Here
          </p>

          <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-bold sm:text-5xl">
            Ready to find your next piece of land?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-emerald-100">
            Explore our available properties and take the first step toward
            owning land.
          </p>

          <a
            href="#properties"
            className="mt-8 inline-flex rounded-full bg-white px-7 py-3.5 font-semibold text-emerald-800 transition hover:bg-emerald-50"
          >
            Explore Properties
          </a>
        </div>
      </section>
    </main>
  );
}
