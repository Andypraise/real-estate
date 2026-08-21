"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute left-0 right-0 top-0 z-50">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-black tracking-tight text-white"
        >
          LAND<span className="text-emerald-400">HAVEN</span>
        </Link>

        {/* ================================
            DESKTOP NAVBAR
        ================================= */}
        <div className="hidden items-center gap-8 md:flex">
          <Link
            href="/"
            className="text-sm font-medium text-white transition hover:text-emerald-300"
          >
            Home
          </Link>

          <Link
            href="/properties"
            className="text-sm font-medium text-white transition hover:text-emerald-300"
          >
            Properties
          </Link>

          <Link
            href="/about"
            className="text-sm font-medium text-white transition hover:text-emerald-300"
          >
            About
          </Link>

          <Link
            href="/contact"
            className="text-sm font-medium text-white transition hover:text-emerald-300"
          >
            Contact
          </Link>

          <Link
            href="/properties"
            className="rounded-full bg-emerald-500 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-400"
          >
            Find Land
          </Link>
        </div>

        {/* ================================
            MOBILE MENU BUTTON
        ================================= */}
        <button
          onClick={() => setOpen(!open)}
          className="relative z-[70] flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <div className="flex w-5 flex-col gap-1.5">
            <span
              className={`block h-0.5 w-5 bg-white transition-all duration-300 ${
                open ? "translate-y-2 rotate-45" : ""
              }`}
            />

            <span
              className={`block h-0.5 w-5 bg-white transition-all duration-300 ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />

            <span
              className={`block h-0.5 w-5 bg-white transition-all duration-300 ${
                open ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </div>
        </button>
      </nav>

      {/* ================================
          MOBILE OVERLAY
      ================================= */}
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      />

      {/* ================================
          MOBILE SLIDE MENU
      ================================= */}
      <div
        className={`fixed left-0 top-0 z-50 h-screen w-[82%] max-w-sm bg-slate-950 shadow-2xl transition-transform duration-500 ease-in-out md:hidden ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Mobile Menu Content */}
        <div className="flex h-full flex-col px-7 pb-8 pt-28">

          {/* Logo */}
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="mb-12 text-2xl font-black tracking-tight text-white"
          >
            LAND<span className="text-emerald-400">HAVEN</span>
          </Link>

          {/* Navigation */}
          <div className="flex flex-col">

            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="border-b border-white/10 py-5 text-base font-medium text-white transition hover:text-emerald-400"
            >
              Home
            </Link>

            <Link
              href="/properties"
              onClick={() => setOpen(false)}
              className="border-b border-white/10 py-5 text-base font-medium text-white transition hover:text-emerald-400"
            >
              Properties
            </Link>

            <Link
              href="/about"
              onClick={() => setOpen(false)}
              className="border-b border-white/10 py-5 text-base font-medium text-white transition hover:text-emerald-400"
            >
              About
            </Link>

            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="border-b border-white/10 py-5 text-base font-medium text-white transition hover:text-emerald-400"
            >
              Contact
            </Link>

          </div>

          {/* CTA */}
          <Link
            href="/properties"
            onClick={() => setOpen(false)}
            className="mt-10 rounded-full bg-emerald-500 px-5 py-4 text-center text-sm font-bold text-white transition hover:bg-emerald-400"
          >
            Find Land
          </Link>

          {/* Bottom Text */}
          <div className="mt-auto">
            <p className="text-xs leading-6 text-white/40">
              Discover land opportunities in strategic locations across
              Nigeria.
            </p>

            <p className="mt-4 text-xs text-white/30">
              © {new Date().getFullYear()} LandHaven
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}