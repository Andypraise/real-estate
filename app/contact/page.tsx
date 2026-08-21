export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#f8faff]">

      {/* ========================================
          HERO
      ======================================== */}
      <section className="relative min-h-[500px] overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=2200&q=85')",
            backgroundPosition: "center 45%",
          }}
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-slate-950/65" />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/70 to-transparent" />

        {/* Hero Content */}
        <div className="relative mx-auto flex min-h-[500px] max-w-7xl items-center px-5 pt-20 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-5 h-1 w-12 bg-[#e39b55]" />

            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white">
              Get In Touch
            </p>

            <h1 className="mt-4 font-serif text-4xl font-bold leading-tight text-emerald-400 sm:text-5xl md:text-6xl">
              Contact Us
            </h1>

            <p className="mt-6 max-w-2xl text-sm leading-7 text-white/90 sm:text-base">
              Have questions about a property, land documentation, inspections
              or our services? Our team is ready to help you.
            </p>
          </div>
        </div>
      </section>

      {/* ========================================
          CONTACT SECTION
      ======================================== */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid gap-12 md:grid-cols-2">

          {/* ========================================
              CONTACT INFORMATION
          ======================================== */}
          <div>
            <div className="mb-5 h-1 w-12 bg-[#e39b55]" />

            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e39b55]">
              Contact Information
            </p>

            <h2 className="mt-3 font-serif text-3xl font-bold text-emerald-500 sm:text-4xl">
              Let&apos;s talk
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-7 text-slate-500">
              Whether you are interested in buying land, need more information
              about a property or want to schedule an inspection, feel free to
              contact us.
            </p>

            {/* Contact Details */}
            <div className="mt-10 space-y-7">

              {/* Office */}
              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-lg text-white">
                  📍
                </div>

                <div>
                  <h3 className="text-sm font-bold text-[#17213a]">
                    Office
                  </h3>

                  <p className="mt-1 text-sm text-slate-400">
                    Aba, Abia State, Nigeria
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-lg text-white">
                  ☎
                </div>

                <div>
                  <h3 className="text-sm font-bold text-[#17213a]">
                    Phone
                  </h3>

                  <p className="mt-1 text-sm text-slate-400">
                    +234 800 000 0000
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-lg text-white">
                  ✉
                </div>

                <div>
                  <h3 className="text-sm font-bold text-[#17213a]">
                    Email
                  </h3>

                  <p className="mt-1 text-sm text-slate-400">
                    hello@landhaven.com
                  </p>
                </div>
              </div>
            </div>

            {/* Working Hours */}
            <div className="mt-10 rounded-2xl bg-[#f1f5fc] p-6">
              <h3 className="text-sm font-bold text-emerald-500">
                Working Hours
              </h3>

              <div className="mt-4 space-y-3 text-xs text-slate-500">
                <div className="flex justify-between gap-5">
                  <span>Monday - Friday</span>
                  <span className="font-semibold">
                    8:00 AM - 5:00 PM
                  </span>
                </div>

                <div className="flex justify-between gap-5">
                  <span>Saturday</span>
                  <span className="font-semibold">
                    9:00 AM - 3:00 PM
                  </span>
                </div>

                <div className="flex justify-between gap-5">
                  <span>Sunday</span>
                  <span className="font-semibold">
                    Closed
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* ========================================
              CONTACT FORM
          ======================================== */}
          <div>
            <form className="rounded-2xl bg-white p-7 shadow-sm sm:p-9">

              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e39b55]">
                Send A Message
              </p>

              <h2 className="mt-2 text-2xl font-bold text-emerald-500">
                How can we help?
              </h2>

              <div className="mt-7 space-y-5">

                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="text-xs font-semibold text-slate-600"
                  >
                    Full Name
                  </label>

                  <input
                    id="name"
                    type="text"
                    placeholder="Enter your full name"
                    className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="text-xs font-semibold text-slate-600"
                  >
                    Email Address
                  </label>

                  <input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label
                    htmlFor="phone"
                    className="text-xs font-semibold text-slate-600"
                  >
                    Phone Number
                  </label>

                  <input
                    id="phone"
                    type="tel"
                    placeholder="Enter your phone number"
                    className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
                  />
                </div>

                {/* Subject */}
                <div>
                  <label
                    htmlFor="subject"
                    className="text-xs font-semibold text-slate-600"
                  >
                    Subject
                  </label>

                  <select
                    id="subject"
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
                  >
                    <option>Property Inquiry</option>
                    <option>Land Inspection</option>
                    <option>Land Documentation</option>
                    <option>Buying Information</option>
                    <option>General Question</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="text-xs font-semibold text-slate-600"
                  >
                    Message
                  </label>

                  <textarea
                    id="message"
                    rows={5}
                    placeholder="Tell us how we can help..."
                    className="mt-2 w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
                  />
                </div>

                {/* Button */}
                <button
                  type="submit"
                  className="w-full rounded-full bg-emerald-500 py-4 text-sm font-semibold text-white transition hover:bg-emerald-600 active:scale-[0.99]"
                >
                  Send Message
                </button>

              </div>
            </form>
          </div>
        </div>
      </section>

      {/* ========================================
          GOOGLE MAP
      ======================================== */}
      <section className="bg-white px-5 py-20">
        <div className="mx-auto max-w-6xl">

          {/* Map Heading */}
          <div className="mb-8">
            <div className="mb-4 h-1 w-12 bg-[#e39b55]" />

            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e39b55]">
              Find Us
            </p>

            <h2 className="mt-3 font-serif text-3xl font-bold text-emerald-500 sm:text-4xl">
              Our Location
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-500">
              Visit our office in Aba, Abia State, Nigeria.
            </p>
          </div>

          {/* Google Maps */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm">

            <iframe
              title="LandHaven Office Location"
              src="https://www.google.com/maps?q=Aba,Abia+State,Nigeria&output=embed"
              width="100%"
              height="450"
              style={{
                border: 0,
              }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />

          </div>

        </div>
      </section>

    </main>
  );
}