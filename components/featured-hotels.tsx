"use client";

import { useState } from "react";
import Image from "next/image";
import { Star, MapPin, Heart, Wifi, Car, Waves, Utensils } from "lucide-react";
import { Button } from "@/components/ui/button";

const hotels = [
  {
    id: 1,
    name: "The Siam Resort",
    location: "Bangkok",
    image: "/images/bangkok.jpg",
    rating: 4.9,
    reviews: 328,
    price: 450,
    amenities: ["wifi", "pool", "restaurant", "parking"],
    featured: true,
  },
  {
    id: 2,
    name: "Amanpuri Phuket",
    location: "Phuket",
    image: "/images/phuket.jpg",
    rating: 4.8,
    reviews: 256,
    price: 680,
    amenities: ["wifi", "pool", "restaurant"],
    featured: false,
  },
  {
    id: 3,
    name: "Four Seasons Koh Samui",
    location: "Koh Samui",
    image: "/images/koh-samui.jpg",
    rating: 4.9,
    reviews: 412,
    price: 590,
    amenities: ["wifi", "pool", "restaurant", "parking"],
    featured: true,
  },
  {
    id: 4,
    name: "Anantara Chiang Mai",
    location: "Chiang Mai",
    image: "/images/chiang-mai.jpg",
    rating: 4.7,
    reviews: 189,
    price: 320,
    amenities: ["wifi", "pool", "restaurant"],
    featured: false,
  },
  {
    id: 5,
    name: "Rayavadee Resort",
    location: "Krabi",
    image: "/images/krabi.jpg",
    rating: 4.8,
    reviews: 275,
    price: 520,
    amenities: ["wifi", "pool", "restaurant", "parking"],
    featured: true,
  },
  {
    id: 6,
    name: "Mandarin Oriental",
    location: "Bangkok",
    image: "/images/bangkok.jpg",
    rating: 4.9,
    reviews: 503,
    price: 720,
    amenities: ["wifi", "pool", "restaurant", "parking"],
    featured: false,
  },
];

const amenityIcons: Record<string, React.ReactNode> = {
  wifi: <Wifi className="h-4 w-4" />,
  pool: <Waves className="h-4 w-4" />,
  restaurant: <Utensils className="h-4 w-4" />,
  parking: <Car className="h-4 w-4" />,
};

export function FeaturedHotels() {
  const [favorites, setFavorites] = useState<number[]>([]);

  const toggleFavorite = (id: number) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fid) => fid !== id) : [...prev, id]
    );
  };

  return (
    <section id="hotels" className="py-20 lg:py-32 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-12">
          <div>
            <p className="text-primary font-medium tracking-widest uppercase text-sm mb-4">
              Featured Hotels
            </p>
            <h2 className="font-serif text-3xl lg:text-5xl font-bold text-foreground text-balance">
              Handpicked Luxury
              <br />
              Accommodations
            </h2>
          </div>
          <Button variant="outline" className="mt-6 lg:mt-0">
            View All Hotels
          </Button>
        </div>

        {/* Hotels Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {hotels.map((hotel) => (
            <article
              key={hotel.id}
              className="group bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={hotel.image}
                  alt={hotel.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {hotel.featured && (
                  <span className="absolute top-4 left-4 bg-accent text-accent-foreground text-xs font-medium px-3 py-1 rounded-full">
                    Featured
                  </span>
                )}
                <button
                  onClick={() => toggleFavorite(hotel.id)}
                  className="absolute top-4 right-4 bg-card/80 backdrop-blur-sm rounded-full p-2 hover:bg-card transition-colors"
                  aria-label={
                    favorites.includes(hotel.id)
                      ? "Remove from favorites"
                      : "Add to favorites"
                  }
                >
                  <Heart
                    className={`h-5 w-5 transition-colors ${
                      favorites.includes(hotel.id)
                        ? "fill-destructive text-destructive"
                        : "text-foreground"
                    }`}
                  />
                </button>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-1 text-sm text-muted-foreground mb-2">
                  <MapPin className="h-4 w-4" />
                  {hotel.location}
                </div>

                <h3 className="font-serif text-xl font-bold text-foreground mb-2">
                  {hotel.name}
                </h3>

                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-accent text-accent" />
                    <span className="text-sm font-medium">{hotel.rating}</span>
                  </div>
                  <span className="text-muted-foreground text-sm">
                    ({hotel.reviews} reviews)
                  </span>
                </div>

                {/* Amenities */}
                <div className="flex items-center gap-3 mb-4">
                  {hotel.amenities.map((amenity) => (
                    <span
                      key={amenity}
                      className="text-muted-foreground"
                      title={amenity.charAt(0).toUpperCase() + amenity.slice(1)}
                    >
                      {amenityIcons[amenity]}
                    </span>
                  ))}
                </div>

                {/* Price & CTA */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div>
                    <span className="text-2xl font-bold text-foreground">
                      ${hotel.price}
                    </span>
                    <span className="text-muted-foreground text-sm">
                      {" "}
                      / night
                    </span>
                  </div>
                  <Button size="sm">Book Now</Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
