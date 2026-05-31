import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";

const featuredDestinations = [
  {
    id: "kyoto",
    name: "Kyoto",
    country: "Japan",
    tagline: "Ancient temples meet modern zen",
    image: "https://images.unsplash.com/photo-1578469645742-46cae010e5d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    rotation: -2,
  },
  {
    id: "santorini",
    name: "Santorini",
    country: "Greece",
    tagline: "Sunset paradise on the Aegean",
    image: "https://images.unsplash.com/photo-1633909198480-85595aa21285?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    rotation: 1.5,
  },
  {
    id: "patagonia",
    name: "Patagonia",
    country: "Chile",
    tagline: "Where wilderness becomes legend",
    image: "https://images.unsplash.com/photo-1558517286-8a9cb0b8c793?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    rotation: -1,
  },
  {
    id: "marrakech",
    name: "Marrakech",
    country: "Morocco",
    tagline: "Colors, spices, and ancient souks",
    image: "https://images.unsplash.com/photo-1702057830533-2afff81a57f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    rotation: 2,
  },
];

const scrollingDestinations = [
  { name: "Swiss Alps", image: "https://images.unsplash.com/photo-1611080402167-ed75bae6df32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800" },
  { name: "Iceland", image: "https://images.unsplash.com/photo-1604223190546-a43e4c7f29d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800" },
  { name: "New Zealand", image: "https://images.unsplash.com/photo-1622717125780-f4950b116473?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800" },
  { name: "Norway", image: "https://images.unsplash.com/photo-1597327108036-262f75e2db6f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800" },
  { name: "Canadian Rockies", image: "https://images.unsplash.com/photo-1530814475243-8163d9d8bf41?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800" },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="relative h-screen w-full">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1604223190546-a43e4c7f29d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920')" }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-forest/40 via-forest/20 to-forest/60" />
        </div>

        <div className="relative h-full flex items-center justify-center px-6">
          <div className="text-center max-w-4xl">
            <p className="text-sand/80 text-sm tracking-[0.3em] uppercase mb-6 font-medium">Your Adventure Begins Here</p>
            <h1 className="font-display text-6xl md:text-8xl text-sand mb-6 leading-tight">
              The World is{" "}
              <span className="relative inline-block italic">
                Waiting
                <div className="absolute -bottom-2 left-0 right-0 h-1 bg-terracotta rounded-full" />
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-sand/90 mb-10 font-light">
              Discover extraordinary places, craft unforgettable journeys
            </p>
            <Link
              href="/destinations"
              className="inline-flex items-center gap-2 bg-terracotta text-sand px-8 py-4 rounded-full hover:bg-[#A0501F] transition-all hover:gap-3 font-medium"
            >
              Explore Destinations
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>

        {/* Compass watermark */}
        <div className="absolute bottom-12 right-12 opacity-20">
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none" className="text-sand">
            <circle cx="40" cy="40" r="38" stroke="currentColor" strokeWidth="1" />
            <line x1="40" y1="5" x2="40" y2="75" stroke="currentColor" strokeWidth="1" />
            <line x1="5" y1="40" x2="75" y2="40" stroke="currentColor" strokeWidth="1" />
            <line x1="15" y1="15" x2="65" y2="65" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2,4" />
            <line x1="65" y1="15" x2="15" y2="65" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2,4" />
            <polygon points="40,8 43,28 40,24 37,28" fill="currentColor" />
            <text x="40" y="6" textAnchor="middle" fontSize="6" fill="currentColor">N</text>
          </svg>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
          <span className="text-sand text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-px h-8 bg-sand animate-pulse" />
        </div>
      </div>

      {/* Divider */}
      <div className="flex items-center justify-center py-12 gap-4">
        <div className="w-24 border-t-2 border-dotted border-terracotta/40" />
        <div className="w-2 h-2 rounded-full bg-terracotta/40" />
        <div className="w-24 border-t-2 border-dotted border-terracotta/40" />
      </div>

      {/* Featured Destinations */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <p className="text-terracotta text-sm tracking-[0.25em] uppercase mb-3 font-medium">Handpicked for You</p>
          <h2 className="font-display text-5xl md:text-6xl text-forest">
            Where Will You Go?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredDestinations.map((dest) => (
            <Link
              key={dest.id}
              href={`/destinations/${dest.id}`}
              className="group cursor-pointer"
              style={{ transform: `rotate(${dest.rotation}deg)` }}
            >
              <div className="bg-sand p-3 rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-3 border-4 border-sand">
                <div className="aspect-[3/4] overflow-hidden rounded">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="mt-3 pb-1 text-center">
                  <div className="flex items-center justify-center gap-1 text-xs text-terracotta mb-1">
                    <MapPin className="w-3 h-3" />
                    {dest.country}
                  </div>
                  <h3 className="font-display text-xl text-forest mb-1">{dest.name}</h3>
                  <p className="text-xs text-forest/60">{dest.tagline}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="flex items-center justify-center py-8 gap-4">
        <div className="w-24 border-t-2 border-dotted border-terracotta/40" />
        <div className="w-2 h-2 rounded-full bg-terracotta/40" />
        <div className="w-24 border-t-2 border-dotted border-terracotta/40" />
      </div>

      {/* Trending Strip */}
      <div className="py-16" style={{ backgroundColor: "rgba(122,140,110,0.12)" }}>
        <div className="mb-8 text-center">
          <p className="text-terracotta text-sm tracking-[0.25em] uppercase mb-3 font-medium">Right Now</p>
          <h2 className="font-display text-4xl md:text-5xl text-forest">Trending Adventures</h2>
        </div>
        <div className="overflow-x-auto scrollbar-hide">
          <div className="flex gap-5 px-6 pb-4" style={{ width: "max-content" }}>
            {scrollingDestinations.map((dest, index) => (
              <div
                key={index}
                className="relative w-72 h-52 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex-shrink-0 cursor-pointer"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest/70 to-transparent flex items-end p-5">
                  <h3 className="font-display text-xl text-sand">{dest.name}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats section */}
      <div className="py-20 bg-forest">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { number: "50+", label: "Destinations" },
            { number: "200+", label: "Itineraries" },
            { number: "10K+", label: "Travelers" },
            { number: "4.9★", label: "Rating" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="font-display text-4xl text-amber mb-2">{stat.number}</div>
              <div className="text-sand/60 text-sm tracking-wide uppercase">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer CTA */}
      <div className="py-24 text-center px-6">
        <p className="text-terracotta text-sm tracking-[0.25em] uppercase mb-4 font-medium">Ready to Go?</p>
        <h2 className="font-display text-4xl md:text-5xl text-forest mb-6">
          Start Planning Your Adventure
        </h2>
        <p className="text-lg text-forest/60 mb-10 max-w-xl mx-auto font-light">
          Create your perfect itinerary, discover hidden gems, and make memories that last a lifetime
        </p>
        <Link
          href="/itinerary"
          className="inline-flex items-center gap-2 bg-terracotta text-sand px-8 py-4 rounded-full hover:bg-[#A0501F] transition-all hover:gap-3 font-medium"
        >
          Build Your Itinerary
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>

      {/* Footer */}
      <footer className="border-t border-terracotta/20 py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="font-display text-xl text-forest tracking-widest">WANDER</span>
          <p className="text-forest/40 text-sm">© 2025 Wander. All adventures reserved.</p>
          <div className="flex gap-6 text-sm text-forest/60">
            <Link href="/destinations" className="hover:text-terracotta transition-colors">Destinations</Link>
            <Link href="/itinerary" className="hover:text-terracotta transition-colors">Itinerary</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
