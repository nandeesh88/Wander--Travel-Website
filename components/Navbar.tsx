"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Plane, Menu, X } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const navTextClass =
    scrolled || !isHome
      ? "text-forest hover:text-terracotta"
      : "text-sand hover:text-amber";

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || !isHome ? "bg-sand shadow-md" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span
            className={`text-2xl tracking-widest font-display transition-colors ${
              scrolled || !isHome ? "text-forest" : "text-sand"
            }`}
          >
            WANDER
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {[
            { href: "/", label: "Home" },
            { href: "/destinations", label: "Destinations" },
            { href: "/itinerary", label: "Itinerary" },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`transition-colors text-sm font-medium ${navTextClass} ${
                pathname === link.href ? "underline underline-offset-4" : ""
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/itinerary"
            className="bg-terracotta text-sand px-6 py-2 rounded-full hover:bg-[#A0501F] transition-colors flex items-center gap-2 text-sm font-medium"
          >
            <Plane className="w-4 h-4" />
            Plan Your Trip
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className={`md:hidden transition-colors ${
            scrolled || !isHome ? "text-forest" : "text-sand"
          }`}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-sand border-t border-terracotta/20 py-4">
          <div className="flex flex-col gap-4 px-6">
            <Link href="/" className="text-forest hover:text-terracotta font-medium">Home</Link>
            <Link href="/destinations" className="text-forest hover:text-terracotta font-medium">Destinations</Link>
            <Link href="/itinerary" className="text-forest hover:text-terracotta font-medium">Itinerary</Link>
            <Link
              href="/itinerary"
              className="bg-terracotta text-sand px-6 py-2 rounded-full hover:bg-[#A0501F] transition-colors flex items-center justify-center gap-2 w-full"
            >
              <Plane className="w-4 h-4" />
              Plan Your Trip
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
