import PropertyCard from "./PropertyCard";

const properties = [
  {
    id: 1,
    title: "Premium Residential Land",
    location: "Aba, Abia State",
    price: "₦2,500,000",
    size: "500 sqm",
    type: "Residential",
    status: "Available",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 2,
    title: "Estate Development Plot",
    location: "Owerri, Imo State",
    price: "₦4,800,000",
    size: "600 sqm",
    type: "Residential",
    status: "Available",
    image:
      "https://images.unsplash.com/photo-1448630360428-65456885c650?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 3,
    title: "Commercial Land",
    location: "Enugu, Enugu State",
    price: "₦8,500,000",
    size: "1,000 sqm",
    type: "Commercial",
    status: "Available",
    image:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=80",
  },
];

export default function FeaturedProperties() {
  return (
    <section id="properties" className="px-6 py-24 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-700">
              Featured Properties
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Find a place for your next big idea.
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Explore some of our available land opportunities in strategic
              locations.
            </p>
          </div>

          <a
            href="/properties"
            className="w-fit rounded-full border border-slate-300 px-6 py-3 text-sm font-bold text-slate-900 transition hover:border-emerald-600 hover:text-emerald-700"
          >
            View All Properties →
          </a>
        </div>

        <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </div>
    </section>
  );
}