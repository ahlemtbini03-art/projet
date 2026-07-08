"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/", label: "Accueil" },
  { href: "/catalogue", label: "Catalogue" },
  { href: "/abonnement", label: "Abonnement" },
  { href: "/contact", label: "Contact" },
];

export default function NavBar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-primaire shadow-sm sticky top-0 z-50">
      <nav className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
        {/* Logo + nom du site sur une ligne */}
        <Link href="/" className="flex items-center gap-2">
          <span className="w-9 h-9 rounded-full bg-white text-primaire flex items-center justify-center font-itim text-lg">
            T
          </span>
          <span className="font-itim text-2xl text-white">Tunis 24</span>
        </Link>

        {/* Menu desktop */}
        <ul className="hidden md:flex items-center gap-8 font-itim text-base">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-white hover:text-secondaire transition-colors"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Bouton menu mobile */}
        <button
          className="md:hidden text-white"
          onClick={() => setOpen((v) => !v)}
          aria-label="Ouvrir le menu"
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </nav>

      {/* Menu mobile */}
      {open && (
        <ul className="md:hidden flex flex-col gap-1 px-4 pb-4 font-itim bg-primaire">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className="block py-2 text-white hover:text-secondaire"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}