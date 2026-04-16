import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { CheckCircle, Calendar, MapPin, Users, CreditCard, Mail, Phone } from "lucide-react";
import Link from "next/link";

const bookingDetails = {
  confirmationNumber: "BK-2026-TH-78542",
  hotel: "The Grand Phuket Resort",
  room: "Deluxe Ocean View",
  location: "Patong Beach, Phuket, Thailand",
  checkIn: "April 15, 2026",
  checkOut: "April 20, 2026",
  nights: 5,
  guests: 2,
  pricePerNight: 250,
  total: 1250,
  guestName: "John Smith",
  email: "john.smith@email.com",
  phone: "+1 234 567 8900",
};

export default function ConfirmationPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      
      <div className="pt-24 lg:pt-28 pb-16 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Success Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-full mb-6">
              <CheckCircle className="h-10 w-10 text-primary" />
            </div>
            <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-2">
              Booking Confirmed!
            </h1>
            <p className="text-muted-foreground">
              Your reservation has been successfully made
            </p>
          </div>

          {/* Confirmation Number */}
          <div className="bg-primary/10 rounded-xl p-4 mb-6 text-center">
            <p className="text-sm text-muted-foreground mb-1">Confirmation Number</p>
            <p className="text-2xl font-bold text-primary tracking-wider">
              {bookingDetails.confirmationNumber}
            </p>
          </div>

          {/* Booking Details Card */}
          <div className="bg-card rounded-xl border border-border overflow-hidden mb-6">
            <div className="p-6 border-b border-border">
              <h2 className="text-xl font-semibold text-card-foreground mb-1">
                {bookingDetails.hotel}
              </h2>
              <p className="text-muted-foreground">{bookingDetails.room}</p>
              <div className="flex items-center gap-2 text-muted-foreground mt-2">
                <MapPin className="h-4 w-4" />
                <span className="text-sm">{bookingDetails.location}</span>
              </div>
            </div>

            <div className="p-6 grid grid-cols-2 gap-6">
              <div>
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Calendar className="h-4 w-4" />
                  <span className="text-sm">Check-in</span>
                </div>
                <p className="font-semibold text-card-foreground">{bookingDetails.checkIn}</p>
              </div>
              <div>
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Calendar className="h-4 w-4" />
                  <span className="text-sm">Check-out</span>
                </div>
                <p className="font-semibold text-card-foreground">{bookingDetails.checkOut}</p>
              </div>
              <div>
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Users className="h-4 w-4" />
                  <span className="text-sm">Guests</span>
                </div>
                <p className="font-semibold text-card-foreground">{bookingDetails.guests} Adults</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Duration</p>
                <p className="font-semibold text-card-foreground">{bookingDetails.nights} Nights</p>
              </div>
            </div>
          </div>

          {/* Guest Information */}
          <div className="bg-card rounded-xl border border-border p-6 mb-6">
            <h3 className="font-semibold text-card-foreground mb-4">Guest Information</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Users className="h-4 w-4 text-muted-foreground" />
                <span className="text-card-foreground">{bookingDetails.guestName}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span className="text-card-foreground">{bookingDetails.email}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span className="text-card-foreground">{bookingDetails.phone}</span>
              </div>
            </div>
          </div>

          {/* Payment Summary */}
          <div className="bg-card rounded-xl border border-border p-6 mb-8">
            <h3 className="font-semibold text-card-foreground mb-4">Payment Summary</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-card-foreground">
                <span>${bookingDetails.pricePerNight} x {bookingDetails.nights} nights</span>
                <span>${bookingDetails.total}</span>
              </div>
              <div className="flex justify-between text-card-foreground">
                <span>Taxes & Fees</span>
                <span>Included</span>
              </div>
              <div className="pt-3 border-t border-border flex justify-between">
                <span className="font-semibold text-card-foreground">Total Paid</span>
                <span className="text-xl font-bold text-primary">${bookingDetails.total}</span>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
              <CreditCard className="h-4 w-4" />
              <span>Paid with Visa ending in 4242</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button className="flex-1" size="lg" asChild>
              <Link href="/">Back to Home</Link>
            </Button>
            <Button variant="outline" className="flex-1" size="lg" asChild>
              <Link href="/detail">Book Another</Link>
            </Button>
          </div>

          {/* Info Text */}
          <p className="text-center text-sm text-muted-foreground mt-6">
            A confirmation email has been sent to {bookingDetails.email}
          </p>
        </div>
      </div>

      <Footer />
    </main>
  );
}
