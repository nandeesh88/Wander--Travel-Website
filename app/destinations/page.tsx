"use client";
import { useState } from "react";
import Link from "next/link";
import { MapPin } from "lucide-react";

type Continent = "All" | "Asia" | "Europe" | "Americas" | "Africa";

interface Destination {
  id: string;
  name: string;
  country: string;
  continent: Continent;
  tagline: string;
  image: string;
}

const destinations: Destination[] = [
  { id: "kyoto", name: "Kyoto", country: "Japan", continent: "Asia", tagline: "Ancient temples meet modern zen", image: "https://images.unsplash.com/photo-1578469645742-46cae010e5d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800" },
  { id: "santorini", name: "Santorini", country: "Greece", continent: "Europe", tagline: "Sunset paradise on the Aegean", image: "https://images.unsplash.com/photo-1633909198480-85595aa21285?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800" },
  { id: "patagonia", name: "Patagonia", country: "Chile", continent: "Americas", tagline: "Where wilderness becomes legend", image: "https://images.unsplash.com/photo-1558517286-8a9cb0b8c793?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800" },
  { id: "marrakech", name: "Marrakech", country: "Morocco", continent: "Africa", tagline: "Colors, spices, and ancient souks", image: "https://images.unsplash.com/photo-1702057830533-2afff81a57f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800" },
  { id: "iceland", name: "Reykjavik", country: "Iceland", continent: "Europe", tagline: "Fire and ice unite", image: "https://images.unsplash.com/photo-1604223190546-a43e4c7f29d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800" },
  { id: "swiss-alps", name: "Swiss Alps", country: "Switzerland", continent: "Europe", tagline: "Alpine perfection awaits", image: "https://images.unsplash.com/photo-1611080402167-ed75bae6df32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800" },
  { id: "new-zealand", name: "Queenstown", country: "New Zealand", continent: "Asia", tagline: "Adventure capital of the world", image: "https://images.unsplash.com/photo-1622717125780-f4950b116473?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800" },
  { id: "tokyo", name: "Tokyo", country: "Japan", continent: "Asia", tagline: "Neon lights and quiet gardens", image: "https://images.unsplash.com/photo-1503640538573-148065ba4904?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800" },
  { id: "norway", name: "Norwegian Fjords", country: "Norway", continent: "Europe", tagline: "Nature's grand masterpiece", image: "https://images.unsplash.com/photo-1597327108036-262f75e2db6f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800" },
];

const filters: Continent[] = ["All", "Asia", "Europe", "Americas", "Africa"];

const aspectRatios = ["aspect-[4/5]", "aspect-[4/3]", "aspect-square", "aspect-[3/4]", "aspect-[4/3]"];

export default function DestinationsPage() {
  const [activeFilter, setActiveFilter] = useState<Continent>("All");

  const filtered = activeFilter === "All" ? destinations : destinations.filter((d) => d.continent === activeFilter);

  return (
    <div className="min-h-screen pt-28 pb-16" style={{ backgroundColor: "rgba(122,140,110,0.08)" }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-terracotta text-sm tracking-[0.25em] uppercase mb-3 font-medium">Discover the Globe</p>
          <h1 className="font-display text-6xl md:text-7xl text-forest mb-4">Explore the World</h1>
          <p className="text-lg text-forest/60 max-w-xl mx-auto font-light">
            From mountain peaks to coastal paradises, find your next adventure
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                activeFilter === filter
                  ? "bg-terracotta text-sand shadow-md"
                  : "bg-sand text-forest border border-terracotta/20 hover:border-terracotta/50"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Masonry-style grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-5 space-y-5">
          {filtered.map((dest, index) => (
            <Link key={dest.id} href={`/destinations/${dest.id}`} className="group block break-inside-avoid mb-5">
              <div className="bg-sand rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border-l-4 border-terracotta">
                <div className={`overflow-hidden ${aspectRatios[index % aspectRatios.length]}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-1 text-xs text-terracotta mb-2 font-medium">
                    <MapPin className="w-3 h-3" />
                    {dest.country}
                  </div>
                  <h3 className="font-display text-2xl text-forest mb-1">{dest.name}</h3>
                  <p className="text-sm text-forest/60">{dest.tagline}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-24 text-forest/40">
            <p className="font-display text-2xl">No destinations found</p>
          </div>
        )}
      </div>
    </div>
  );
}
