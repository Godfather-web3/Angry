"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* NAVBAR */}
      <header className="fixed top-0 left-0 w-full z-50 bg-white border-b border-red-100">
        <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          
          {/* LOGO */}
          <Link
            href="/"
            className="text-2xl font-extrabold tracking-tight text-red-600"
          >
            $ANGRY
          </Link>

          {/* DESKTOP LINKS */}
          <div className="hidden md:flex items-center gap-10 text-sm font-medium">
            <Link href="#about" className="hover:text-red-600 transition">
              About
            </Link>
            <Link href="#tokenomics" className="hover:text-red-600 transition">
              Tokenomics
            </Link>
            <Link href="#ai" className="hover:text-red-600 transition">
              AI Generator
            </Link>
            <Link href="#roadmap" className="hover:text-red-600 transition">
              Ragemap
            </Link>
          </div>

          {/* DESKTOP CTA */}
          <Link
            href="#ai"
            className="hidden md:inline-flex btn-rage rounded-full bg-red-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-red-700 transition"
          >
            Make it angry →
          </Link>

          {/* MOBILE BUTTON */}
          <button
            onClick={() => setOpen(true)}
            className="md:hidden text-3xl text-red-600"
          >
            ☰
          </button>
        </nav>
      </header>

      {/* MOBILE OVERLAY */}
      <div
        className={`fixed inset-0 z-40 bg-black/30 transition-opacity ${
          open ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setOpen(false)}
      />

      {/* MOBILE MENU */}
      <aside
        className={`fixed top-0 right-0 z-50 h-full w-72 bg-white shadow-xl transform transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-6 flex flex-col gap-8">
          
          {/* CLOSE */}
          <button
            onClick={() => setOpen(false)}
            className="self-end text-2xl text-red-600"
          >
            ✕
          </button>

          {/* LINKS */}
          <Link
            href="#about"
            onClick={() => setOpen(false)}
            className="text-lg font-semibold hover:text-red-600 transition"
          >
            About
          </Link>

          <Link
            href="#tokenomics"
            onClick={() => setOpen(false)}
            className="text-lg font-semibold hover:text-red-600 transition"
          >
            Tokenomics
          </Link>

          <Link
            href="#ai"
            onClick={() => setOpen(false)}
            className="text-lg font-semibold hover:text-red-600 transition"
          >
            AI Generator
          </Link>

          <Link
            href="#ragemap"
            onClick={() => setOpen(false)}
            className="text-lg font-semibold hover:text-red-600 transition"
          >
            Ragemap
          </Link>

          {/* CTA */}
          <Link
            href="#ai"
            onClick={() => setOpen(false)}
            className="btn-rage mt-6 rounded-full bg-red-600 px-6 py-3 text-center font-semibold text-white hover:bg-red-700 transition"
          >
            Make it angry →
          </Link>
        </div>
      </aside>
    </>
  );
}