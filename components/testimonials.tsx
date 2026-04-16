"use client";

import { useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    location: "New York, USA",
    rating: 5,
    text: "An absolutely magical experience! The attention to detail at the Four Seasons Koh Samui was beyond anything we could have imagined. The private villa with infinity pool overlooking the ocean made our honeymoon unforgettable.",
    hotel: "Four Seasons Koh Samui",
  },
  {
    id: 2,
    name: "James Chen",
    location: "Singapore",
    rating: 5,
    text: "Sawadee Hotels made planning our family vacation incredibly easy. The staff went above and beyond to accommodate our children, and the cultural experiences they arranged gave us a deeper appreciation for Thai heritage.",
    hotel: "Anantara Chiang Mai",
  },
  {
    id: 3,
    name: "Emma Williams",
    location: "London, UK",
    rating: 5,
    text: "The Rayavadee Resort in Krabi exceeded all expectations. Waking up to the stunning limestone cliffs and having breakfast on the beach was pure bliss. Already planning our return trip!",
    hotel: "Rayavadee Resort",
  },
  {
    id: 4,
    name: "Marcus Schmidt",
    location: "Berlin, Germany",
    rating: 5,
    text: "From the seamless booking process to the warm Thai hospitality, everything was perfect. The spa treatments at Amanpuri were the highlight of our wellness retreat. Highly recommend!",
    hotel: "Amanpuri Phuket",
  },
];

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const current = testimonials[currentIndex];

  return (
    <section className="py-20 lg:py-32 bg-primary text-primary-foreground">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-accent font-medium tracking-widest uppercase text-sm mb-4">
            Guest Stories
          </p>
          <h2 className="font-serif text-3xl lg:text-5xl font-bold mb-4 text-balance">
            What Our Guests Say
          </h2>
        </div>

        {/* Testimonial Card */}
        <div className="relative">
          <Quote className="h-16 w-16 text-primary-foreground/20 absolute -top-4 -left-4" />

          <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-8 lg:p-12">
            {/* Rating */}
            <div className="flex items-center gap-1 mb-6">
              {Array.from({ length: current.rating }).map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-accent text-accent" />
              ))}
            </div>

            {/* Quote */}
            <blockquote className="text-lg lg:text-xl leading-relaxed mb-8">
              &ldquo;{current.text}&rdquo;
            </blockquote>

            {/* Author */}
            <div className="flex items-center justify-between">
              <div>
                <p className="font-bold text-lg">{current.name}</p>
                <p className="text-primary-foreground/70 text-sm">
                  {current.location}
                </p>
                <p className="text-accent text-sm mt-1">{current.hotel}</p>
              </div>

              {/* Navigation */}
              <div className="flex items-center gap-2">
                <button
                  onClick={prevTestimonial}
                  className="p-2 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={nextTestimonial}
                  className="p-2 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Dots */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  i === currentIndex
                    ? "bg-accent w-6"
                    : "bg-primary-foreground/30"
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
