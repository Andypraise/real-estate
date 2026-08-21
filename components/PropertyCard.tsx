type Property = {
  id: number;
  title: string;
  location: string;
  price: string;
  size: string;
  type: string;
  image: string;
  status: string;
};

type PropertyCardProps = {
  property: Property;
};

export default function PropertyCard({ property }: PropertyCardProps) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Image */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        <div className="absolute left-4 top-4 rounded-full bg-emerald-500 px-3 py-1.5 text-xs font-bold text-white">
          {property.status}
        </div>

        <button
          aria-label="Save property"
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-lg shadow-md backdrop-blur-sm transition hover:bg-white"
        >
          ♡
        </button>

        <div className="absolute bottom-4 left-4 rounded-lg bg-slate-950/80 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
          {property.type}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-slate-900">
              {property.title}
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              📍 {property.location}
            </p>
          </div>
        </div>

        <div className="mt-5 flex items-center gap-5 border-y border-slate-100 py-4 text-sm text-slate-600">
          <span>📐 {property.size}</span>
          <span>✓ Verified</span>
        </div>

        <div className="mt-5 flex items-end justify-between">
          <div>
            <p className="text-xs font-medium text-slate-400">Starting from</p>

            <p className="mt-1 text-xl font-black text-emerald-700">
              {property.price}
            </p>
          </div>

          <a
            href={`/properties/${property.id}`}
            className="rounded-full bg-slate-900 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-700"
          >
            View
          </a>
        </div>
      </div>
    </article>
  );
}