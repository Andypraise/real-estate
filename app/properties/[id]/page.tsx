import Link from "next/link";
import { notFound } from "next/navigation";

const properties = [
  {
    id: 1,
    title: "Premium Residential Land",
    location: "Aba, Abia State",
    price: 2500000,
    size: 500,
    type: "Residential",
    status: "Available",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=85",
    description:
      "A strategically located residential land suitable for building a family home or long-term property investment.",
    document: "Title documentation available",
  },
  {
    id: 2,
    title: "Estate Development Plot",
    location: "Owerri, Imo State",
    price: 4800000,
    size: 600,
    type: "Residential",
    status: "Available",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85",
    description:
      "A residential plot located within a developing area with access to surrounding communities and amenities.",
    document: "Documentation details available",
  },
  {
    id: 3,
    title: "Commercial Land",
    location: "Enugu, Enugu State",
    price: 8500000,
    size: 1000,
    type: "Commercial",
    status: "Available",
    image:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=85",
    description:
      "A spacious commercial property suitable for offices, shops, business premises or other approved developments.",
    document: "Documentation details available",
  },
];

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function PropertyDetails({ params }: PageProps) {
  const { id } = await params;

  const property = properties.find(
    (item) => item.id === Number(id)
  );

  if (!property) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#f8faff]">

      {/* ========================================
          PROPERTY HERO
      ======================================== */}
      <section className="relative min-h-[500px] overflow-hidden">

        {/* Property Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('${property.image}')`,
            backgroundPosition: "center 45%",
          }}
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-slate-950/65" />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/70 to-transparent" />

        {/* Hero Content */}
        <div className="relative mx-auto flex min-h-[500px] max-w-7xl items-end px-5 pb-16 pt-28 lg:px-8">

          <div className="max-w-4xl">

            {/* Back Button */}
            <Link
              href="/properties"
              className="mb-8 inline-flex items-center rounded-full border border-white/30 bg-white/10 px-5 py-2.5 text-xs font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              ← Back to Properties
            </Link>

            {/* Property Type */}
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#e39b55]">
              {property.type} Property
            </p>

            {/* Title */}
            <h1 className="mt-3 max-w-3xl font-serif text-4xl font-bold leading-tight text-emerald-400 sm:text-5xl md:text-6xl">
              {property.title}
            </h1>

            {/* Location */}
            <p className="mt-5 flex items-center gap-2 text-sm text-white/90 sm:text-base">
              <span>📍</span>
              {property.location}
            </p>

            {/* Status + Price */}
            <div className="mt-7 flex flex-wrap items-center gap-4">

              <span
                className={`rounded-full px-4 py-2 text-xs font-bold ${
                  property.status === "Available"
                    ? "bg-emerald-500 text-white"
                    : "bg-orange-500 text-white"
                }`}
              >
                {property.status}
              </span>

              <span className="text-xl font-bold text-white sm:text-2xl">
                ₦{property.price.toLocaleString()}
              </span>

            </div>

          </div>
        </div>
      </section>


      {/* ========================================
          PROPERTY CONTENT
      ======================================== */}
      <section className="mx-auto max-w-6xl px-5 py-16">

        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr]">

          {/* ========================================
              LEFT CONTENT
          ======================================== */}
          <div>

            {/* Property Image */}
            <div className="overflow-hidden rounded-2xl bg-[#edf3ff] p-3 shadow-sm">

              <img
                src={property.image}
                alt={property.title}
                className="h-[420px] w-full rounded-xl object-cover"
              />

            </div>


            {/* Description */}
            <div className="mt-10">

              <div className="mb-4 h-1 w-12 bg-[#e39b55]" />

              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e39b55]">
                Property Description
              </p>

              <h2 className="mt-3 font-serif text-3xl font-bold text-emerald-500">
                {property.title}
              </h2>

              <p className="mt-5 text-sm leading-8 text-slate-500">
                {property.description}
              </p>

            </div>


            {/* Property Overview */}
            <div className="mt-12">

              <div className="mb-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e39b55]">
                  Property Information
                </p>

                <h2 className="mt-2 font-serif text-2xl font-bold text-emerald-500">
                  Property Overview
                </h2>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">

                <div className="rounded-xl bg-white p-5 shadow-sm">
                  <p className="text-xs text-slate-400">
                    Location
                  </p>

                  <p className="mt-2 text-sm font-bold text-slate-700">
                    📍 {property.location}
                  </p>
                </div>

                <div className="rounded-xl bg-white p-5 shadow-sm">
                  <p className="text-xs text-slate-400">
                    Land Size
                  </p>

                  <p className="mt-2 text-sm font-bold text-slate-700">
                    📐 {property.size} SQM
                  </p>
                </div>

                <div className="rounded-xl bg-white p-5 shadow-sm">
                  <p className="text-xs text-slate-400">
                    Property Type
                  </p>

                  <p className="mt-2 text-sm font-bold text-slate-700">
                    🏷 {property.type}
                  </p>
                </div>

                <div className="rounded-xl bg-white p-5 shadow-sm">
                  <p className="text-xs text-slate-400">
                    Status
                  </p>

                  <p className="mt-2 text-sm font-bold text-emerald-500">
                    ✓ {property.status}
                  </p>
                </div>

              </div>

            </div>

          </div>


          {/* ========================================
              RIGHT INFORMATION CARD
          ======================================== */}
          <aside>

            <div className="sticky top-8 rounded-2xl bg-white p-7 shadow-lg">

              {/* Status */}
              <span
                className={`inline-flex rounded-full px-4 py-2 text-xs font-bold ${
                  property.status === "Available"
                    ? "bg-emerald-50 text-emerald-600"
                    : "bg-orange-50 text-orange-600"
                }`}
              >
                {property.status}
              </span>


              {/* Price */}
              <p className="mt-6 text-sm text-slate-400">
                Property Price
              </p>

              <h2 className="mt-1 text-3xl font-black text-emerald-500">
                ₦{property.price.toLocaleString()}
              </h2>


              {/* Details */}
              <div className="mt-7 space-y-5 border-y border-slate-100 py-6">

                <div className="flex justify-between gap-5">
                  <span className="text-sm text-slate-400">
                    Location
                  </span>

                  <span className="text-right text-sm font-semibold text-slate-700">
                    {property.location}
                  </span>
                </div>

                <div className="flex justify-between gap-5">
                  <span className="text-sm text-slate-400">
                    Land Size
                  </span>

                  <span className="text-sm font-semibold text-slate-700">
                    {property.size} SQM
                  </span>
                </div>

                <div className="flex justify-between gap-5">
                  <span className="text-sm text-slate-400">
                    Property Type
                  </span>

                  <span className="text-sm font-semibold text-slate-700">
                    {property.type}
                  </span>
                </div>

                <div className="flex justify-between gap-5">
                  <span className="text-sm text-slate-400">
                    Documentation
                  </span>

                  <span className="text-right text-sm font-semibold text-slate-700">
                    {property.document}
                  </span>
                </div>

              </div>


              {/* WhatsApp */}
              <a
                href={`https://wa.me/2348000000000?text=Hello%20I%20am%20interested%20in%20${encodeURIComponent(
                  property.title
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 block rounded-full bg-emerald-500 py-4 text-center text-sm font-bold text-white transition hover:bg-emerald-600"
              >
                Contact Agent
              </a>


              {/* Inspection */}
              <button
                type="button"
                className="mt-3 w-full rounded-full border border-emerald-400 py-4 text-sm font-bold text-emerald-500 transition hover:bg-emerald-50"
              >
                Schedule Inspection
              </button>

            </div>

          </aside>

        </div>

      </section>

    </main>
  );
}