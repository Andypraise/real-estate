"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type Property = {
  id: number;
  title: string;
  location: string;
  price: number;
  size: number;
  type: "Residential" | "Commercial" | "Agricultural";
  status: "Available" | "Reserved";
  image: string;
};

const properties: Property[] = [
  {
    id: 1,
    title: "Premium Residential Land",
    location: "Aba, Abia State",
    price: 2500000,
    size: 500,
    type: "Residential",
    status: "Available",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=85",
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
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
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
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 4,
    title: "Affordable Residential Plot",
    location: "Umuahia, Abia State",
    price: 1800000,
    size: 450,
    type: "Residential",
    status: "Available",
    image:
      "https://images.unsplash.com/photo-1448630360428-65456885c650?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 5,
    title: "Agricultural Land",
    location: "Ohafia, Abia State",
    price: 3500000,
    size: 2000,
    type: "Agricultural",
    status: "Available",
    image:
      "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 6,
    title: "Prime Commercial Plot",
    location: "Port Harcourt, Rivers State",
    price: 12500000,
    size: 800,
    type: "Commercial",
    status: "Reserved",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85",
  },
];

export default function PropertiesPage() {
  const [search, setSearch] = useState("");
  const [propertyType, setPropertyType] = useState("All");
  const [priceRange, setPriceRange] = useState("All");
  const [landSize, setLandSize] = useState("All");

  const filteredProperties = useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    return properties.filter((property) => {
      // Search
      const matchesSearch =
        searchValue === "" ||
        property.title.toLowerCase().includes(searchValue) ||
        property.location.toLowerCase().includes(searchValue);

      // Property type
      const matchesType =
        propertyType === "All" || property.type === propertyType;

      // Price
      let matchesPrice = true;

      if (priceRange === "Under ₦3M") {
        matchesPrice = property.price < 3_000_000;
      }

      if (priceRange === "₦3M - ₦7M") {
        matchesPrice =
          property.price >= 3_000_000 && property.price <= 7_000_000;
      }

      if (priceRange === "₦7M - ₦15M") {
        matchesPrice =
          property.price > 7_000_000 && property.price <= 15_000_000;
      }

      if (priceRange === "Above ₦15M") {
        matchesPrice = property.price > 15_000_000;
      }

      // Land size
      let matchesSize = true;

      if (landSize === "Under 500 SQM") {
        matchesSize = property.size < 500;
      }

      if (landSize === "500 - 1000 SQM") {
        matchesSize = property.size >= 500 && property.size <= 1000;
      }

      if (landSize === "Above 1000 SQM") {
        matchesSize = property.size > 1000;
      }

      return matchesSearch && matchesType && matchesPrice && matchesSize;
    });
  }, [search, propertyType, priceRange, landSize]);

  const clearFilters = () => {
    setSearch("");
    setPropertyType("All");
    setPriceRange("All");
    setLandSize("All");
  };

  return (
    <main className="min-h-screen bg-[#f8faff]">
      {/* ========================================
          HERO
      ======================================== */}
      <section className="relative min-h-[540px] overflow-hidden">
        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=2200&q=85')",
            backgroundPosition: "center 45%",
          }}
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-slate-950/65" />

        {/* Gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/70 to-transparent" />

        {/* Hero content */}
        <div className="relative mx-auto flex min-h-[540px] max-w-7xl items-center px-5 pt-24 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-5 h-1 w-12 bg-[#e39b55]" />

            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white">
              Explore Properties
            </p>

            <h1 className="mt-4 font-serif text-4xl font-bold leading-tight text-emerald-400 sm:text-5xl md:text-6xl">
              Find Your Perfect Land
            </h1>

            <p className="mt-6 max-w-2xl text-sm leading-7 text-white/90 sm:text-base">
              Discover carefully selected land opportunities in strategic
              locations across Nigeria. Search by location, property type,
              price and land size.
            </p>

            <Link
              href="#properties"
              className="mt-8 inline-flex rounded-full bg-emerald-500 px-7 py-3 text-sm font-semibold text-white transition hover:bg-emerald-400"
            >
              Browse Properties
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================
          FILTERS
      ======================================== */}
      <section className="relative z-10 mx-auto -mt-10 max-w-6xl px-5">
        <div className="rounded-2xl bg-emerald-500 p-5 shadow-xl sm:p-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {/* Search */}
            <div>
              <label
                htmlFor="property-search"
                className="text-[10px] font-bold uppercase tracking-wider text-white/80"
              >
                Search
              </label>

              <input
                id="property-search"
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Location or property..."
                className="mt-2 w-full rounded-lg bg-white px-4 py-3 text-sm text-slate-700 outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-white/40"
              />
            </div>

            {/* Type */}
            <div>
              <label
                htmlFor="property-type"
                className="text-[10px] font-bold uppercase tracking-wider text-white/80"
              >
                Property Type
              </label>

              <select
                id="property-type"
                value={propertyType}
                onChange={(event) => setPropertyType(event.target.value)}
                className="mt-2 w-full rounded-lg bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:ring-2 focus:ring-white/40"
              >
                <option value="All">All Types</option>
                <option value="Residential">Residential</option>
                <option value="Commercial">Commercial</option>
                <option value="Agricultural">Agricultural</option>
              </select>
            </div>

            {/* Price */}
            <div>
              <label
                htmlFor="price-range"
                className="text-[10px] font-bold uppercase tracking-wider text-white/80"
              >
                Price
              </label>

              <select
                id="price-range"
                value={priceRange}
                onChange={(event) => setPriceRange(event.target.value)}
                className="mt-2 w-full rounded-lg bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:ring-2 focus:ring-white/40"
              >
                <option value="All">All Prices</option>
                <option value="Under ₦3M">Under ₦3M</option>
                <option value="₦3M - ₦7M">₦3M - ₦7M</option>
                <option value="₦7M - ₦15M">₦7M - ₦15M</option>
                <option value="Above ₦15M">Above ₦15M</option>
              </select>
            </div>

            {/* Size */}
            <div>
              <label
                htmlFor="land-size"
                className="text-[10px] font-bold uppercase tracking-wider text-white/80"
              >
                Land Size
              </label>

              <select
                id="land-size"
                value={landSize}
                onChange={(event) => setLandSize(event.target.value)}
                className="mt-2 w-full rounded-lg bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:ring-2 focus:ring-white/40"
              >
                <option value="All">All Sizes</option>
                <option value="Under 500 SQM">Under 500 SQM</option>
                <option value="500 - 1000 SQM">500 - 1000 SQM</option>
                <option value="Above 1000 SQM">Above 1000 SQM</option>
              </select>
            </div>
          </div>

          {/* Clear filters */}
          {(search ||
            propertyType !== "All" ||
            priceRange !== "All" ||
            landSize !== "All") && (
            <button
              onClick={clearFilters}
              className="mt-4 text-xs font-semibold text-white underline underline-offset-4 transition hover:text-white/70"
            >
              Clear all filters
            </button>
          )}
        </div>
      </section>

      {/* ========================================
          PROPERTIES
      ======================================== */}
      <section
        id="properties"
        className="mx-auto max-w-6xl px-5 py-20"
      >
        {/* Section heading */}
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e39b55]">
              Available Properties
            </p>

            <h2 className="mt-2 font-serif text-3xl font-bold text-emerald-500 sm:text-4xl">
              {filteredProperties.length}{" "}
              {filteredProperties.length === 1
                ? "Property"
                : "Properties"}{" "}
              Found
            </h2>
          </div>

          <p className="text-xs text-slate-400">
            Showing {filteredProperties.length} of {properties.length}
          </p>
        </div>

        {/* Property grid */}
        {filteredProperties.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProperties.map((property) => (
              <article
                key={property.id}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                {/* Image */}
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  {/* Image overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                  {/* Status */}
                  <span
                    className={`absolute left-4 top-4 rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide text-white ${
                      property.status === "Available"
                        ? "bg-emerald-500"
                        : "bg-orange-500"
                    }`}
                  >
                    {property.status}
                  </span>

                  {/* Type */}
                  <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-semibold text-slate-700 backdrop-blur">
                    {property.type}
                  </span>
                </div>

                {/* Card body */}
                <div className="p-5">
                  <p className="text-sm font-bold text-[#e39b55]">
                    ₦{property.price.toLocaleString("en-NG")}
                  </p>

                  <h3 className="mt-2 text-lg font-bold text-emerald-600">
                    {property.title}
                  </h3>

                  <p className="mt-2 flex items-center gap-1 text-xs text-slate-400">
                    <span>📍</span>
                    {property.location}
                  </p>

                  {/* Property details */}
                  <div className="mt-5 flex items-center gap-4 border-y border-slate-100 py-4 text-xs text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <span>📐</span>
                      {property.size.toLocaleString()} SQM
                    </span>

                    <span className="h-4 w-px bg-slate-200" />

                    <span className="flex items-center gap-1.5">
                      <span>🏷</span>
                      {property.type}
                    </span>
                  </div>

                  {/* Details */}
                  <Link
                    href={`/properties/${property.id}`}
                    className="mt-5 block rounded-full bg-emerald-500 py-3 text-center text-xs font-bold text-white transition hover:bg-emerald-400"
                  >
                    View Property Details
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          /* No results */
          <div className="rounded-2xl bg-white px-5 py-20 text-center shadow-sm">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-3xl text-emerald-500">
              ⌕
            </div>

            <h3 className="mt-5 text-xl font-bold text-slate-800">
              No properties found
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-400">
              We couldn't find any property matching your current search and
              filters. Try changing your search criteria.
            </p>

            <button
              onClick={clearFilters}
              className="mt-6 rounded-full bg-emerald-500 px-7 py-3 text-xs font-bold text-white transition hover:bg-emerald-400"
            >
              Clear Filters
            </button>
          </div>
        )}
      </section>
    </main>
  );
}