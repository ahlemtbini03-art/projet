import { Itim, Merriweather } from "next/font/google";
import "./globals.css";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";

const itim = Itim({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-itim-google",
});

const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-merriweather-google",
});

export const metadata = {
  title: "Actualités du développement Web, IA et nouvelles technologies",
  description:
    "TechNews est un site d'actualités consacré au développement Web et à l'intelligence artificielle",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body
        className={`${itim.variable} ${merriweather.variable} font-merriweather antialiased bg-gray-50`}
      >
        <NavBar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}