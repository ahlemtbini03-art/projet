import Link from "next/link";

const links = [
  { href: "/", label: "Accueil" },
  { href: "/catalogue", label: "Catalogue" },
  { href: "/abonnement", label: "Abonnement" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-primaire text-white mt-16">
      <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-merriweather text-sm text-center md:text-left">
          VOTRE-NOM-PRÉNOM- TechNews © 2026
        </p>

        <ul className="flex gap-6 font-itim text-sm">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="hover:text-secondaire transition-colors">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/contact"
          className="bg-secondaire text-white font-itim px-5 py-2 rounded-md hover:opacity-90 transition"
        >
          Contactez-nous
        </Link>
      </div>
    </footer>
  );
}