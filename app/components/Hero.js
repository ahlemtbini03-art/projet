import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative w-full h-[70vh] min-h-[420px]">
      <Image
        src="https://picsum.photos/id/1074/1600/900"
        alt="Image de couverture TechNews"
        fill
        priority
        className="object-cover"
      />
      {/* Voile sombre pour la lisibilité du texte */}
      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 h-full max-w-6xl mx-auto px-4 flex flex-col justify-center items-start gap-6 text-white">
        <h1 className="font-itim text-4xl md:text-5xl max-w-xl">
          Toute l&apos;actualité Web, IA &amp; nouvelles technologies
        </h1>
        <p className="font-merriweather text-lg max-w-lg text-gray-100">
          Restez informé des dernières tendances du développement et de l&apos;intelligence artificielle.
        </p>

        <div className="flex gap-4">
          <Link
            href="/news"
            className="bg-primaire hover:opacity-90 transition text-white font-itim px-6 py-3 rounded-md"
          >
            Lire les Actus
          </Link>
          <Link
            href="/abonnement"
            className="bg-secondaire hover:opacity-90 transition text-white font-itim px-6 py-3 rounded-md"
          >
            S&apos;abonner
          </Link>
        </div>
      </div>
    </section>
  );
}