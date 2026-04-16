import Image from "next/image";
import { ArrowRight } from "lucide-react";

const destinations = [
  {
    name: "Phuket",
    description: "Pristine beaches & vibrant nightlife",
    image: "/images/phuket.jpg",
    hotels: 48,
  },
  {
    name: "Bangkok",
    description: "Ancient temples & modern luxury",
    image: "/images/bangkok.jpg",
    hotels: 72,
  },
  {
    name: "Koh Samui",
    description: "Romantic island paradise",
    image: "/images/koh-samui.jpg",
    hotels: 35,
  },
  {
    name: "Chiang Mai",
    description: "Mountain retreats & cultural heritage",
    image: "/images/chiang-mai.jpg",
    hotels: 42,
  },
  {
    name: "Krabi",
    description: "Dramatic cliffs & emerald waters",
    image: "/images/krabi.jpg",
    hotels: 28,
  },
];

export function Destinations() {
  return (
    <section id="destinations" className="py-20 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-primary font-medium tracking-widest uppercase text-sm mb-4">
            Popular Destinations
          </p>
          <h2 className="font-serif text-3xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Explore Thailand&apos;s
            <br />
            Most Beautiful Places
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
            From tropical islands to cultural capitals, find your perfect
            getaway among our handpicked destinations.
          </p>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((destination, index) => (
            <article
              key={destination.name}
              className={`group relative rounded-xl overflow-hidden cursor-pointer ${
                index === 0 ? "md:col-span-2 md:row-span-2" : ""
              }`}
            >
              <div
                className={`relative ${
                  index === 0 ? "h-[400px] md:h-full" : "h-[280px]"
                }`}
              >
                <Image
                  src={destination.image}
                  alt={destination.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-end justify-between">
                  <div>
                    <h3 className="font-serif text-2xl lg:text-3xl font-bold text-card mb-1">
                      {destination.name}
                    </h3>
                    <p className="text-card/80 text-sm mb-2">
                      {destination.description}
                    </p>
                    <p className="text-accent text-sm font-medium">
                      {destination.hotels} Hotels
                    </p>
                  </div>
                  <div className="bg-card/20 backdrop-blur-sm rounded-full p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-x-2 group-hover:translate-x-0">
                    <ArrowRight className="h-5 w-5 text-card" />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
