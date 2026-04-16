import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Star, MapPin, Wifi, Car, Coffee, Waves, Users, Calendar } from "lucide-react";

const hotel = {
  name: "The Grand Phuket Resort",
  location: "Patong Beach, Phuket, Thailand",
  rating: 4.8,
  reviews: 2341,
  price: 250,
  description: "Experience luxury at its finest with breathtaking ocean views, world-class amenities, and authentic Thai hospitality. Our resort offers a perfect blend of modern comfort and traditional elegance.",
  amenities: [
    { icon: Wifi, name: "Free WiFi" },
    { icon: Car, name: "Free Parking" },
    { icon: Coffee, name: "Breakfast Included" },
    { icon: Waves, name: "Infinity Pool" },
  ],
  images: [
    "/images/phuket.jpg",
    "/images/koh-samui.jpg",
    "/images/bangkok.jpg",
  ],
};

const rooms = [
  {
    name: "Deluxe Ocean View",
    size: "45 sqm",
    guests: 2,
    price: 250,
    image: "/images/koh-samui.jpg",
  },
  {
    name: "Premium Suite",
    size: "65 sqm",
    guests: 3,
    price: 380,
    image: "/images/bangkok.jpg",
  },
  {
    name: "Royal Villa",
    size: "120 sqm",
    guests: 4,
    price: 650,
    image: "/images/phuket.jpg",
  },
];

export default function DetailPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      
      <div className="pt-20 lg:pt-24">
        {/* Hero Image */}
        <div className="relative h-[50vh] min-h-[350px]">
          <Image
            src="/images/phuket.jpg"
            alt={hotel.name}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>

        <div className="max-w-6xl mx-auto px-4 -mt-20 relative z-10">
          {/* Hotel Info Card */}
          <div className="bg-card rounded-xl p-6 lg:p-8 shadow-lg border border-border mb-8">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
              <div>
                <h1 className="text-3xl lg:text-4xl font-bold text-card-foreground mb-2">
                  {hotel.name}
                </h1>
                <div className="flex items-center gap-2 text-muted-foreground mb-4">
                  <MapPin className="h-4 w-4" />
                  <span>{hotel.location}</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    <Star className="h-5 w-5 fill-accent text-accent" />
                    <span className="font-semibold text-card-foreground">{hotel.rating}</span>
                  </div>
                  <span className="text-muted-foreground">({hotel.reviews} reviews)</span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-muted-foreground text-sm">Starting from</p>
                <p className="text-3xl font-bold text-primary">${hotel.price}</p>
                <p className="text-muted-foreground text-sm">per night</p>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="bg-card rounded-xl p-6 lg:p-8 border border-border mb-8">
            <h2 className="text-xl font-semibold text-card-foreground mb-4">About this hotel</h2>
            <p className="text-muted-foreground leading-relaxed">{hotel.description}</p>
            
            {/* Amenities */}
            <div className="mt-6 pt-6 border-t border-border">
              <h3 className="text-lg font-semibold text-card-foreground mb-4">Amenities</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {hotel.amenities.map((amenity) => (
                  <div key={amenity.name} className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                    <amenity.icon className="h-5 w-5 text-primary" />
                    <span className="text-sm text-card-foreground">{amenity.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Available Rooms */}
          <div className="bg-card rounded-xl p-6 lg:p-8 border border-border mb-16">
            <h2 className="text-xl font-semibold text-card-foreground mb-6">Available Rooms</h2>
            <div className="space-y-4">
              {rooms.map((room) => (
                <div
                  key={room.name}
                  className="flex flex-col sm:flex-row gap-4 p-4 bg-muted rounded-lg border border-border"
                >
                  <div className="relative w-full sm:w-48 h-32 rounded-lg overflow-hidden flex-shrink-0">
                    <Image
                      src={room.image}
                      alt={room.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h3 className="font-semibold text-card-foreground mb-1">{room.name}</h3>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>{room.size}</span>
                        <div className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          <span>{room.guests} guests</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-xl font-bold text-primary">${room.price}</p>
                        <p className="text-xs text-muted-foreground">per night</p>
                      </div>
                      <Button asChild>
                        <a href="/confirmation">Book Now</a>
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
