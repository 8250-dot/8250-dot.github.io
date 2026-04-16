"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";

const trendingDestinations = [
  {
    name: "Phuket",
    image: "/images/phuket.jpg",
    description: "Tropical beaches & nightlife",
  },
  {
    name: "Bangkok",
    image: "/images/bangkok.jpg",
    description: "Temples & street food",
  },
  {
    name: "Koh Samui",
    image: "/images/koh-samui.jpg",
    description: "Island paradise",
  },
];

export function Hero() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <section className="relative">
      {/* Hero Image Section */}
      <div className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero-thailand.jpg"
            alt="Beautiful beach in Thailand"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-foreground/30" />
        </div>

        {/* Hero Text */}
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white text-balance drop-shadow-lg">
            Where are you going?
          </h1>
        </div>
      </div>

      {/* Search Box Section */}
      <div className="bg-background py-8 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="flex gap-2">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search destinations, hotels..."
                className="w-full bg-muted border border-border rounded-lg pl-12 pr-4 py-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <Button size="lg" className="px-8" asChild>
              <Link href="/detail">Search</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Trending Destinations Section */}
      <div className="bg-background pb-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-8">
            Trending destinations
          </h2>
          
<div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {trendingDestinations.map((destination) => (
              <Link
                key={destination.name}
                href="/detail"
                className="group relative rounded-xl overflow-hidden cursor-pointer block"
              >
                <div className="aspect-[4/3] relative">
                  <Image
                    src={destination.image}
                    alt={destination.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/20 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="text-xl font-semibold text-white">
                    {destination.name}
                  </h3>
                  <p className="text-white/80 text-sm">
                    {destination.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
