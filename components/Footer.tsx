export default function Footer() {
  return (
    <footer id="contact" className="bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <a href="/" className="text-2xl font-black">
              LAND<span className="text-emerald-400">HAVEN</span>
            </a>

            <p className="mt-5 max-w-md leading-7 text-slate-400">
              Helping people discover land opportunities and take confident
              steps toward property ownership.
            </p>

            <div className="mt-6 flex gap-3">
              {["f", "𝕏", "in", "◎"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-700 text-sm font-bold text-slate-300 transition hover:border-emerald-500 hover:text-emerald-400"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-bold">Quick Links</h3>

            <div className="mt-5 flex flex-col gap-3 text-sm text-slate-400">
              <a href="/" className="transition hover:text-emerald-400">
                Home
              </a>

              <a href="#properties" className="transition hover:text-emerald-400">
                Properties
              </a>

              <a href="#about" className="transition hover:text-emerald-400">
                About Us
              </a>

              <a href="#contact" className="transition hover:text-emerald-400">
                Contact
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-bold">Contact</h3>

            <div className="mt-5 space-y-4 text-sm text-slate-400">
              <p>📍 Aba, Abia State, Nigeria</p>
              <p>📞 +234 800 000 0000</p>
              <p>✉️ hello@landhaven.com</p>
              <p>🕐 Mon - Sat: 8:00 AM - 6:00 PM</p>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-slate-800 pt-7 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} LandHaven. All rights reserved.
        </div>
      </div>
    </footer>
  );
}