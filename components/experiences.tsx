import { Palmtree, Utensils, Sparkles, Mountain, Waves, Plane } from "lucide-react";

const experiences = [
  {
    icon: <Palmtree className="h-8 w-8" />,
    title: "Beach Retreats",
    description:
      "Relax on pristine white sand beaches with crystal clear waters and world-class service.",
  },
  {
    icon: <Utensils className="h-8 w-8" />,
    title: "Culinary Journeys",
    description:
      "Savor authentic Thai cuisine from street food to Michelin-starred restaurants.",
  },
  {
    icon: <Sparkles className="h-8 w-8" />,
    title: "Wellness & Spa",
    description:
      "Rejuvenate with traditional Thai massage and holistic wellness treatments.",
  },
  {
    icon: <Mountain className="h-8 w-8" />,
    title: "Cultural Tours",
    description:
      "Explore ancient temples, royal palaces, and vibrant local markets.",
  },
  {
    icon: <Waves className="h-8 w-8" />,
    title: "Water Adventures",
    description:
      "Dive into snorkeling, kayaking, and island-hopping adventures.",
  },
  {
    icon: <Plane className="h-8 w-8" />,
    title: "Private Tours",
    description:
      "Exclusive access to hidden gems with personalized itineraries.",
  },
];

export function Experiences() {
  return (
    <section id="experiences" className="py-20 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-primary font-medium tracking-widest uppercase text-sm mb-4">
            Unique Experiences
          </p>
          <h2 className="font-serif text-3xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            More Than Just a Stay
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
            Create unforgettable memories with our curated collection of
            authentic Thai experiences, tailored to your preferences.
          </p>
        </div>

        {/* Experiences Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {experiences.map((experience) => (
            <article
              key={experience.title}
              className="group p-8 bg-card rounded-xl border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300 cursor-pointer"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                {experience.icon}
              </div>
              <h3 className="font-serif text-xl font-bold text-foreground mb-3">
                {experience.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {experience.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
