import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Search, MapPin, Star, Shield, Zap, Clock, ChevronRight, Layers, Car, Bike, BadgeCheck } from "lucide-react";
import heroImg from "@/assets/parking-hero.png";

const features = [
  { icon: Search, title: "Smart Search", desc: "Find parking by location, vehicle type, price, and availability in seconds." },
  { icon: Star, title: "Smart Recommendations", desc: "Our system recommends the closest, cheapest, and most suitable slots for your vehicle." },
  { icon: Zap, title: "Instant Booking", desc: "Book, pay, and receive your QR code in under 60 seconds. No queues, no hassle." },
  { icon: Shield, title: "Secure & Verified", desc: "All parking locations are verified. Your payment and data are fully protected." },
  { icon: Clock, title: "Dynamic Pricing", desc: "Fair pricing based on peak hours, normal hours, and night rates." },
  { icon: BadgeCheck, title: "Loyalty Rewards", desc: "Earn points on every booking. 100 bookings = 1 free parking hour." },
];

const stats = [
  { value: "500+", label: "Parking Locations" },
  { value: "50K+", label: "Happy Drivers" },
  { value: "1M+", label: "Bookings Made" },
  { value: "99.9%", label: "Uptime" },
];

const locationTypes = [
  { label: "Malls", icon: "🏬" },
  { label: "Airports", icon: "✈️" },
  { label: "Hospitals", icon: "🏥" },
  { label: "Offices", icon: "🏢" },
  { label: "Events", icon: "🎪" },
  { label: "Private", icon: "🔑" },
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [, navigate] = useLocation();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/search?q=${encodeURIComponent(search)}`);
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Layers className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="text-lg font-bold">ParkEase</span>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="ghost" onClick={() => navigate("/login")} className="text-sm">Sign In</Button>
          <Button onClick={() => navigate("/register")} className="text-sm bg-primary text-primary-foreground hover:bg-primary/90">Get Started</Button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-background" />
        <div className="relative max-w-6xl mx-auto px-6 py-20 lg:py-28 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <Badge className="mb-6 bg-primary/20 text-primary border border-primary/30">Smart Parking Marketplace</Badge>
            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground leading-tight mb-6">
              Park Smarter,<br />
              <span className="text-primary">Drive Faster</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              India's most advanced parking reservation platform. Book your slot in seconds, pay securely, and arrive stress-free.
            </p>
            <form onSubmit={handleSearch} className="flex gap-3 max-w-md">
              <div className="relative flex-1">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Enter location or area..."
                  className="pl-10 bg-card border-border"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
              </div>
              <Button type="submit" className="bg-primary text-primary-foreground hover:bg-primary/90 px-6">
                <Search className="w-4 h-4 mr-2" />Search
              </Button>
            </form>
            <div className="flex flex-wrap gap-2 mt-5">
              {["Bangalore", "Mumbai", "Delhi", "Hyderabad"].map(city => (
                <button key={city} onClick={() => navigate(`/search?q=${city}`)} className="text-xs px-3 py-1.5 rounded-full border border-border hover:border-primary/50 hover:text-primary text-muted-foreground transition-colors">
                  {city}
                </button>
              ))}
            </div>
          </div>
          <div className="hidden lg:block relative">
            <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent z-10 rounded-2xl" />
            <img src={heroImg} alt="Smart parking" className="rounded-2xl w-full object-cover h-80 border border-border/50" />
            <div className="absolute bottom-6 left-6 z-20 bg-card/90 backdrop-blur-sm border border-border rounded-xl p-4 max-w-xs">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-xs font-medium text-green-400">45 slots available</span>
              </div>
              <div className="text-sm font-semibold">Phoenix Mall Parking</div>
              <div className="text-xs text-muted-foreground">Whitefield, Bangalore · ₹60/hr</div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-border bg-card/30">
        <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map(({ value, label }) => (
            <div key={label} className="text-center">
              <div className="text-3xl font-bold text-primary">{value}</div>
              <div className="text-sm text-muted-foreground mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Location Types */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold mb-2">Park Anywhere</h2>
        <p className="text-muted-foreground mb-8">Find parking at every type of venue across India</p>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
          {locationTypes.map(({ label, icon }) => (
            <button key={label} onClick={() => navigate(`/search?type=${label.toLowerCase()}`)} className="flex flex-col items-center gap-2 p-4 rounded-xl border border-border hover:border-primary/50 hover:bg-primary/5 transition-all group">
              <span className="text-2xl">{icon}</span>
              <span className="text-xs font-medium text-muted-foreground group-hover:text-primary transition-colors">{label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-card/20 border-y border-border">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold mb-3">Everything You Need</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">A complete parking ecosystem built for drivers, providers, and administrators</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(({ icon: Icon, title, desc }) => (
              <Card key={title} className="bg-card border-border hover:border-primary/30 transition-colors">
                <CardContent className="p-6">
                  <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Vehicle types */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-2xl font-bold mb-4">Every Vehicle, Every Need</h2>
            <p className="text-muted-foreground mb-6">Dedicated slots for all vehicle types with specialized amenities</p>
            <div className="space-y-3">
              {[
                { type: "Bike", price: "₹20/hr", desc: "Compact, affordable bike parking" },
                { type: "Car", price: "₹40/hr", desc: "Standard car parking across all locations" },
                { type: "EV", price: "₹60/hr", desc: "EV charging slots with fast chargers" },
                { type: "VIP", price: "₹150/hr", desc: "Premium covered VIP parking bays" },
                { type: "Handicapped", price: "₹30/hr", desc: "Accessible parking near entrances" },
              ].map(({ type, price, desc }) => (
                <div key={type} className="flex items-center gap-4 p-3 rounded-lg border border-border hover:border-primary/30 transition-colors">
                  <div className="w-9 h-9 rounded-lg bg-primary/20 flex items-center justify-center shrink-0">
                    <Car className="w-4 h-4 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="font-medium text-sm">{type}</span>
                    <p className="text-xs text-muted-foreground">{desc}</p>
                  </div>
                  <span className="text-sm font-semibold text-primary shrink-0">{price}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-4">
            <Card className="bg-gradient-to-br from-primary/20 to-primary/5 border-primary/30">
              <CardContent className="p-6">
                <div className="text-lg font-bold mb-2">Become a Parking Provider</div>
                <p className="text-sm text-muted-foreground mb-4">List your parking space and earn revenue. Join 500+ providers on ParkEase.</p>
                <Button variant="outline" className="border-primary/50 text-primary hover:bg-primary/10" onClick={() => navigate("/register")}>
                  Register as Provider <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </CardContent>
            </Card>
            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <div className="text-lg font-bold mb-2">Loyalty Rewards Program</div>
                <p className="text-sm text-muted-foreground mb-4">Every booking earns you points. 100 bookings = 1 free hour of parking.</p>
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-muted rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full w-1/3" />
                  </div>
                  <span className="text-xs text-muted-foreground">33/100</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border bg-gradient-to-br from-primary/10 to-background">
        <div className="max-w-6xl mx-auto px-6 py-16 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Park Smarter?</h2>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">Join thousands of drivers who save time and money every day with ParkEase.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 px-8" onClick={() => navigate("/register")}>
              Create Free Account
            </Button>
            <Button size="lg" variant="outline" className="border-border hover:border-primary/50 px-8" onClick={() => navigate("/search")}>
              Browse Parking
            </Button>
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-8 px-6 text-center text-sm text-muted-foreground">
        <p>ParkEase &copy; 2024 &mdash; Smart Parking Marketplace &amp; Reservation Platform</p>
      </footer>
    </div>
  );
}
