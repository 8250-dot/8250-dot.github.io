import Link from "next/link";
import { Facebook, Instagram, Twitter, Youtube, MapPin, Phone, Mail } from "lucide-react";

const footerLinks = {
  destinations: [
    { name: "Phuket", href: "#" },
    { name: "Bangkok", href: "#" },
    { name: "Koh Samui", href: "#" },
    { name: "Chiang Mai", href: "#" },
    { name: "Krabi", href: "#" },
  ],
  company: [
    { name: "About Us", href: "#about" },
    { name: "Careers", href: "#" },
    { name: "Press", href: "#" },
    { name: "Partners", href: "#" },
    { name: "Blog", href: "#" },
  ],
  support: [
    { name: "Help Center", href: "#" },
    { name: "Contact Us", href: "#" },
    { name: "Cancellation Policy", href: "#" },
    { name: "Travel Insurance", href: "#" },
    { name: "COVID-19 Info", href: "#" },
  ],
};

const socialLinks = [
  { name: "Facebook", icon: <Facebook className="h-5 w-5" />, href: "#" },
  { name: "Instagram", icon: <Instagram className="h-5 w-5" />, href: "#" },
  { name: "Twitter", icon: <Twitter className="h-5 w-5" />, href: "#" },
  { name: "YouTube", icon: <Youtube className="h-5 w-5" />, href: "#" },
];

export function Footer() {
  return (
    <footer id="about" className="bg-secondary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <span className="font-serif text-3xl font-bold text-card">
                Sawadee
              </span>
              <span className="text-xs text-card/70 tracking-widest uppercase">
                Hotels
              </span>
            </Link>
            <p className="text-card/70 mb-6 max-w-sm leading-relaxed">
              Discover the finest luxury hotels and resorts across Thailand.
              From pristine beaches to ancient temples, we curate unforgettable
              experiences.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-card/70">
                <MapPin className="h-4 w-4 text-accent" />
                <span className="text-sm">123 Sukhumvit Road, Bangkok 10110</span>
              </div>
              <div className="flex items-center gap-3 text-card/70">
                <Phone className="h-4 w-4 text-accent" />
                <span className="text-sm">+66 2 123 4567</span>
              </div>
              <div className="flex items-center gap-3 text-card/70">
                <Mail className="h-4 w-4 text-accent" />
                <span className="text-sm">hello@sawadeehotels.com</span>
              </div>
            </div>
          </div>

          {/* Destinations */}
          <div>
            <h3 className="font-bold text-lg mb-4">Destinations</h3>
            <ul className="space-y-3">
              {footerLinks.destinations.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-card/70 hover:text-accent transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-bold text-lg mb-4">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-card/70 hover:text-accent transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-bold text-lg mb-4">Support</h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-card/70 hover:text-accent transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/50 text-sm">
            &copy; 2026 Bookling.com. All rights reserved.
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <Link
                key={social.name}
                href={social.href}
                className="text-white/50 hover:text-primary transition-colors"
                aria-label={social.name}
              >
                {social.icon}
              </Link>
            ))}
          </div>

          {/* Legal Links */}
          <div className="flex items-center gap-4 text-sm">
            <Link
              href="#"
              className="text-white/50 hover:text-primary transition-colors"
            >
              Privacy
            </Link>
            <Link
              href="#"
              className="text-white/50 hover:text-primary transition-colors"
            >
              Terms
            </Link>
            <Link
              href="#"
              className="text-white/50 hover:text-primary transition-colors"
            >
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
