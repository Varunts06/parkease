import { useState } from "react";
import { useLocation } from "wouter";
import { useListParkingLocations } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Slider } from "@/components/ui/slider";
import { Search, MapPin, Star, Zap, Car, Filter, ChevronRight } from "lucide-react";

const vehicleTypes = ["all", "bike", "car", "ev", "vip", "handicapped"];

export default function SearchPage() {
  const [, navigate] = useLocation();
  const [search, setSearch] = useState("");
  const [vehicleType, setVehicleType] = useState("all");
  const [maxPrice, setMaxPrice] = useState(200);
  const [showFilters, setShowFilters] = useState(false);

  const params = {
    ...(search ? { search } : {}),
    ...(vehicleType !== "all" ? { vehicle_type: vehicleType } : {}),
    ...(maxPrice < 200 ? { max_price: maxPrice } : {}),
  };

  const { data: locations, isLoading } = useListParkingLocations(params);

  const typeColors: Record<string, string> = {
    mall: "bg-purple-500/20 text-purple-400",
    airport: "bg-blue-500/20 text-blue-400",
    hospital: "bg-green-500/20 text-green-400",
    office: "bg-amber-500/20 text-amber-400",
    event_venue: "bg-pink-500/20 text-pink-400",
    private: "bg-gray-500/20 text-gray-400",
    street: "bg-orange-500/20 text-orange-400",
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Find Parking</h1>
        <p className="text-muted-foreground text-sm mt-1">Search across 500+ verified parking locations</p>
      </div>

      {/* Search */}
      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search by location, area, or city..." className="pl-10 bg-card border-border" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <Button variant="outline" className="border-border shrink-0" onClick={() => setShowFilters(!showFilters)}>
          <Filter className="w-4 h-4 mr-2" />Filters
        </Button>
      </div>

      {/* Filters */}
      {showFilters && (
        <Card className="bg-card border-border">
          <CardContent className="p-4 space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Vehicle Type</label>
              <div className="flex flex-wrap gap-2">
                {vehicleTypes.map(vt => (
                  <button key={vt} onClick={() => setVehicleType(vt)} className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors capitalize ${vehicleType === vt ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground hover:border-primary/50"}`}>
                    {vt === "all" ? "All Types" : vt}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Max Price: ₹{maxPrice}/hr</label>
              <Slider value={[maxPrice]} onValueChange={([v]) => setMaxPrice(v)} min={20} max={200} step={10} className="w-full max-w-xs" />
            </div>
          </CardContent>
        </Card>
      )}

      {/* Results */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm text-muted-foreground">
            {isLoading ? "Searching..." : `${locations?.length || 0} locations found`}
          </span>
        </div>

        {isLoading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array(6).fill(0).map((_, i) => <Skeleton key={i} className="h-56 w-full" />)}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {(locations || []).map(loc => (
              <Card key={loc.id} className="bg-card border-border hover:border-primary/30 transition-all cursor-pointer group" onClick={() => navigate(`/locations/${loc.id}`)}>
                <CardContent className="p-0">
                  <div className="h-32 bg-gradient-to-br from-primary/20 to-secondary/10 rounded-t-lg flex items-center justify-center relative overflow-hidden">
                    <div className="w-12 h-12 rounded-xl bg-primary/30 flex items-center justify-center">
                      <Car className="w-6 h-6 text-primary" />
                    </div>
                    <div className="absolute top-3 left-3">
                      <Badge className={`text-xs ${typeColors[loc.locationType ?? ""] || "bg-muted text-muted-foreground"} border-0`}>
                        {loc.locationType?.replace("_", " ")}
                      </Badge>
                    </div>
                    <div className="absolute top-3 right-3">
                      <Badge className={`text-xs border-0 ${loc.availableSlots > 10 ? "bg-green-500/20 text-green-400" : loc.availableSlots > 0 ? "bg-yellow-500/20 text-yellow-400" : "bg-red-500/20 text-red-400"}`}>
                        {loc.availableSlots > 0 ? `${loc.availableSlots} free` : "Full"}
                      </Badge>
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h3 className="font-semibold text-sm leading-snug group-hover:text-primary transition-colors">{loc.name}</h3>
                      <span className="text-sm font-bold text-primary shrink-0">₹{loc.pricePerHour}/hr</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground mb-3">
                      <MapPin className="w-3 h-3" />{loc.address}
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        {loc.hasEVCharging && <span className="flex items-center gap-1 text-emerald-400"><Zap className="w-3 h-3" />EV</span>}
                        {loc.isCovered && <span className="text-blue-400">Covered</span>}
                        {loc.hasVIP && <span className="text-amber-400">VIP</span>}
                      </div>
                      {loc.rating && (
                        <div className="flex items-center gap-1 text-xs">
                          <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                          <span className="font-medium">{loc.rating}</span>
                          <span className="text-muted-foreground">({loc.reviewCount})</span>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {!isLoading && locations?.length === 0 && (
          <div className="text-center py-16 text-muted-foreground">
            <MapPin className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p className="text-sm">No parking locations found. Try a different search.</p>
          </div>
        )}
      </div>
    </div>
  );
}
