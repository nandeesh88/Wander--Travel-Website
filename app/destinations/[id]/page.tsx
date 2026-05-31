import Link from "next/link";
import { ArrowLeft, Calendar, Globe, Coins, Plus } from "lucide-react";
import { notFound } from "next/navigation";

const destinationData: Record<string, {
  name: string; country: string; heroImage: string; bestTime: string;
  language: string; currency: string; description: string;
  mustDo: string[]; gallery: string[];
}> = {
  kyoto: {
    name: "Kyoto", country: "Japan",
    heroImage: "https://images.unsplash.com/photo-1578469645742-46cae010e5d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920",
    bestTime: "March–May, Oct–Nov", language: "Japanese", currency: "Yen (¥)",
    description: "Kyoto, once the imperial capital of Japan, is a living museum of traditional culture. Famous for its countless Buddhist temples, serene zen gardens, geisha districts, and cherry blossom paths, it remains Japan's spiritual heart.",
    mustDo: [
      "Visit Fushimi Inari Shrine — thousands of vermillion torii gates winding up a mountain",
      "Wander through the ethereal bamboo groves of Arashiyama at dawn",
      "Attend a traditional tea ceremony in the Gion district",
      "Marvel at the golden reflection of Kinkaku-ji temple",
      "Walk the Philosopher's Path during cherry blossom season",
    ],
    gallery: [
      "https://images.unsplash.com/photo-1624253321171-1be53e12f5f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
      "https://images.unsplash.com/photo-1582603455714-a46aaf41e5d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
      "https://images.unsplash.com/photo-1505069446780-4ef442b5207f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
      "https://images.unsplash.com/photo-1503640538573-148065ba4904?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    ],
  },
  santorini: {
    name: "Santorini", country: "Greece",
    heroImage: "https://images.unsplash.com/photo-1633909198480-85595aa21285?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920",
    bestTime: "April–November", language: "Greek", currency: "Euro (€)",
    description: "Santorini is a volcanic island in the Greek Cyclades, renowned for dramatic caldera views, iconic white-washed villages, and some of the world's most celebrated sunsets. Every corner is a postcard waiting to happen.",
    mustDo: [
      "Watch the legendary sunset from the clifftop village of Oia",
      "Explore the ancient Minoan ruins at the archaeological site of Akrotiri",
      "Swim at the otherworldly Red Beach beneath volcanic cliffs",
      "Taste volcanic wines at a cliffside vineyard overlooking the caldera",
      "Sail around the caldera on a catamaran at golden hour",
    ],
    gallery: [
      "https://images.unsplash.com/photo-1718939048678-61be3fe7e5d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
      "https://images.unsplash.com/photo-1775483544547-e87c7c11310d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
      "https://images.unsplash.com/photo-1718939045538-471e086588a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
      "https://images.unsplash.com/photo-1761047726471-7a4c00abb3e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    ],
  },
  patagonia: {
    name: "Patagonia", country: "Chile & Argentina",
    heroImage: "https://images.unsplash.com/photo-1558517286-8a9cb0b8c793?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920",
    bestTime: "November–March", language: "Spanish", currency: "Chilean / Argentine Peso",
    description: "Patagonia stretches across the southern tip of South America, offering some of the planet's most dramatic wilderness. Jagged granite towers, colossal glaciers, and unbroken skies make it the ultimate destination for true adventurers.",
    mustDo: [
      "Complete the legendary W Trek through Torres del Paine National Park",
      "Witness the thunderous calving of Perito Moreno Glacier",
      "Spot guanacos, Andean condors, and elusive pumas in the wild",
      "Kayak across turquoise glacial lakes surrounded by peaks",
      "Hike to the base of the iconic Fitz Roy massif at sunrise",
    ],
    gallery: [
      "https://images.unsplash.com/photo-1546569397-ab326af881f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
      "https://images.unsplash.com/photo-1558517286-6b7b81953cb5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
      "https://images.unsplash.com/photo-1682024619121-aabb0305a496?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
      "https://images.unsplash.com/photo-1658312627438-30d1299683fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    ],
  },
  marrakech: {
    name: "Marrakech", country: "Morocco",
    heroImage: "https://images.unsplash.com/photo-1702057830533-2afff81a57f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920",
    bestTime: "March–May, Sept–Nov", language: "Arabic, French", currency: "Moroccan Dirham (MAD)",
    description: "Marrakech is a feast for every sense — a city of intoxicating scents, vivid colors, and 1,000 years of layered history. The Medina's labyrinthine souks give way to tranquil riads and grand imperial palaces.",
    mustDo: [
      "Get beautifully lost in the labyrinthine souks of the old Medina",
      "Visit the breathtaking Bahia Palace and its scented gardens",
      "Absorb the electric atmosphere of Djemaa el-Fna square at dusk",
      "Discover the blue-and-yellow oasis of the Majorelle Garden",
      "Surrender to a full traditional hammam ritual",
    ],
    gallery: [
      "https://images.unsplash.com/photo-1762538190295-276692c3d3b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
      "https://images.unsplash.com/photo-1716146755954-4f197a5b6031?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
      "https://images.unsplash.com/photo-1769972269606-2863e0b37535?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
      "https://images.unsplash.com/photo-1771148885088-81b45902fe8a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    ],
  },
};

export async function generateStaticParams() {
  return Object.keys(destinationData).map((id) => ({ id }));
}

export default async function DestinationDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const destination = destinationData[id];
  if (!destination) notFound();

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="relative h-[70vh] w-full">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${destination.heroImage}')` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-forest/50 via-forest/20 to-forest/75" />
        </div>
        <div className="relative h-full flex items-end pb-16 px-6">
          <div className="max-w-7xl mx-auto w-full">
            <Link
              href="/destinations"
              className="inline-flex items-center gap-2 text-sand/80 hover:text-amber transition-colors mb-6 text-sm font-medium"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Destinations
            </Link>
            <h1 className="font-display text-6xl md:text-8xl text-sand italic">{destination.name}</h1>
            <p className="text-xl text-sand/80 mt-2 font-light">{destination.country}</p>
          </div>
        </div>
      </div>

      {/* Info Cards */}
      <div className="bg-sand py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {[
              { icon: Calendar, label: "Best Time to Visit", value: destination.bestTime },
              { icon: Globe, label: "Language", value: destination.language },
              { icon: Coins, label: "Currency", value: destination.currency },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-4 p-5 rounded-xl bg-sand border border-terracotta/15 shadow-sm">
                <div className="bg-terracotta/10 p-3 rounded-lg flex-shrink-0">
                  <Icon className="w-5 h-5 text-terracotta" />
                </div>
                <div>
                  <h3 className="text-xs text-forest/50 uppercase tracking-wide mb-1 font-medium">{label}</h3>
                  <p className="text-forest font-medium">{value}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-lg text-forest/75 max-w-3xl leading-relaxed font-light">{destination.description}</p>
        </div>
      </div>

      {/* Must Do */}
      <div className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="text-terracotta text-sm tracking-[0.25em] uppercase mb-3 font-medium">Essentials</p>
          <h2 className="font-display text-4xl md:text-5xl text-forest mb-10">Must-Do Experiences</h2>
          <div className="space-y-5">
            {destination.mustDo.map((item, index) => (
              <div key={index} className="flex gap-5 items-start group">
                <div className="flex-shrink-0 w-11 h-11 rounded-full bg-terracotta text-sand flex items-center justify-center font-display text-lg shadow-md group-hover:bg-amber group-hover:text-forest transition-colors">
                  {index + 1}
                </div>
                <p className="text-lg text-forest/80 pt-2 leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Gallery */}
      <div className="py-16 px-6" style={{ backgroundColor: "rgba(122,140,110,0.1)" }}>
        <div className="max-w-7xl mx-auto">
          <p className="text-terracotta text-sm tracking-[0.25em] uppercase mb-3 font-medium">Snapshots</p>
          <h2 className="font-display text-4xl md:text-5xl text-forest mb-10">Gallery</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {destination.gallery.map((image, index) => (
              <div
                key={index}
                className={`overflow-hidden rounded-xl ${index === 0 ? "md:col-span-2 md:row-span-2" : ""}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={image}
                  alt={`${destination.name} ${index + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500 min-h-[180px]"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-sand py-20 px-6 text-center">
        <h2 className="font-display text-4xl md:text-5xl text-forest mb-4">
          Ready to Explore {destination.name}?
        </h2>
        <p className="text-lg text-forest/60 mb-10 max-w-md mx-auto font-light">
          Add this destination to your itinerary and start building your dream trip
        </p>
        <Link
          href="/itinerary"
          className="inline-flex items-center gap-2 bg-terracotta text-sand px-8 py-4 rounded-full hover:bg-[#A0501F] transition-all hover:gap-3 font-medium"
        >
          <Plus className="w-5 h-5" />
          Add to Itinerary
        </Link>
      </div>
    </div>
  );
}
