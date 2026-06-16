import { useState } from "react";
import { useRoute, useLocation } from "wouter";
import { useGetParkingLocation, useListParkingSlots, useListReviews, useGetRecommendedSlots, useCreateBooking, useListVehicles } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Star, MapPin, Zap, Car, ArrowLeft, CheckCircle } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { apiFetch } from "@/lib/api";

const vehicleTypeColors: Record<string, string> = {
  bike: "bg-blue-500/20 text-blue-400",
  car: "bg-green-500/20 text-green-400",
  ev: "bg-emerald-500/20 text-emerald-400",
  vip: "bg-amber-500/20 text-amber-400",
  handicapped: "bg-purple-500/20 text-purple-400",
};

export default function LocationDetail() {
  const [, params] = useRoute("/locations/:id");
  const [, navigate] = useLocation();
  const { user, token } = useAuth();
  const id = parseInt(params?.id || "0");

  const { data: location, isLoading: lLoading } = useGetParkingLocation(id);
  const { data: slots, isLoading: sLoading } = useListParkingSlots(id);
  const { data: reviews } = useListReviews({ location_id: id });
  const { data: recommended } = useGetRecommendedSlots({ location_id: id });
  const { data: vehicles } = useListVehicles();

  const [selectedSlot, setSelectedSlot] = useState<number | null>(null);
  const [selectedVehicle, setSelectedVehicle] = useState<number | null>(null);
  const [booking, setBooking] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleBook = async () => {
    if (!selectedSlot || !selectedVehicle) return;
    setBooking(true);
    try {
      await apiFetch("/bookings", {
        method: "POST",
        token,
        body: JSON.stringify({
          slotId: selectedSlot,
          locationId: id,
          vehicleId: selectedVehicle,
          startTime: new Date().toISOString(),
        }),
      });
      setSuccess(true);
      setTimeout(() => navigate("/bookings"), 2000);
    } catch (err: any) {
      alert(err.message);
    } finally {
      setBooking(false);
    }
  };

  if (lLoading) return <div className="p-6"><Skeleton className="h-64 w-full" /></div>;
  if (!location) return <div className="p-6 text-muted-foreground">Location not found.</div>;

  const availableSlots = slots?.filter(s => s.status === "available") || [];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" onClick={() => navigate("/search")} className="p-1.5">
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div>
          <h1 className="text-xl font-bold">{location.name}</h1>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <MapPin className="w-3 h-3" />{location.address}, {location.city}
          </div>
        </div>
      </div>

      {success && (
        <div className="flex items-center gap-2 p-4 rounded-lg bg-green-500/10 border border-green-500/30 text-green-400">
          <CheckCircle className="w-5 h-5" />
          <span className="font-medium">Booking confirmed! Redirecting to bookings...</span>
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Location Info */}
        <div className="lg:col-span-2 space-y-5">
          {/* Info card */}
          <Card className="bg-card border-border">
            <CardContent className="p-5">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-5">
                {[
                  { label: "Price", value: `₹${location.pricePerHour}/hr` },
                  { label: "Total Slots", value: location.totalSlots },
                  { label: "Available", value: location.availableSlots },
                  { label: "Rating", value: location.rating ? `${location.rating} ★` : "N/A" },
                ].map(({ label, value }) => (
                  <div key={label} className="text-center p-3 rounded-lg bg-muted/30">
                    <div className="text-lg font-bold text-primary">{value}</div>
                    <div className="text-xs text-muted-foreground mt-1">{label}</div>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                {location.isCovered && <Badge className="bg-blue-500/20 text-blue-400 border-0">Covered Parking</Badge>}
                {location.hasEVCharging && <Badge className="bg-emerald-500/20 text-emerald-400 border-0"><Zap className="w-3 h-3 mr-1" />EV Charging</Badge>}
                {location.hasVIP && <Badge className="bg-amber-500/20 text-amber-400 border-0">VIP Slots</Badge>}
                <Badge className="bg-muted text-muted-foreground border-0 capitalize">{location.locationType?.replace("_", " ")}</Badge>
              </div>
            </CardContent>
          </Card>

          {/* Slots */}
          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Available Slots ({availableSlots.length})</CardTitle>
            </CardHeader>
            <CardContent>
              {sLoading ? (
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">{Array(8).fill(0).map((_, i) => <Skeleton key={i} className="h-16" />)}</div>
              ) : availableSlots.length === 0 ? (
                <p className="text-muted-foreground text-sm text-center py-4">No available slots. Consider joining the waiting list.</p>
              ) : (
                <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-2">
                  {availableSlots.map(slot => (
                    <button key={slot.id} onClick={() => setSelectedSlot(slot.id === selectedSlot ? null : slot.id)}
                      className={`p-3 rounded-lg border text-center transition-all ${selectedSlot === slot.id ? "bg-primary text-primary-foreground border-primary" : "bg-muted/30 border-border hover:border-primary/50"}`}>
                      <div className="text-xs font-bold">{slot.slotNumber}</div>
                      <div className={`text-xs mt-1 ${selectedSlot === slot.id ? "text-primary-foreground/80" : "text-muted-foreground"} capitalize`}>{slot.vehicleType}</div>
                      <div className={`text-xs font-medium mt-0.5 ${selectedSlot === slot.id ? "text-primary-foreground" : "text-primary"}`}>₹{slot.pricePerHour}/hr</div>
                    </button>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Reviews */}
          {reviews && reviews.length > 0 && (
            <Card className="bg-card border-border">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Reviews ({reviews.length})</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {reviews.slice(0, 3).map(r => (
                  <div key={r.id} className="p-3 rounded-lg bg-muted/30">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-medium">{r.userName || "User"}</span>
                      <div className="flex">
                        {Array(5).fill(0).map((_, i) => (
                          <Star key={i} className={`w-3 h-3 ${i < r.rating ? "text-yellow-400 fill-yellow-400" : "text-muted-foreground"}`} />
                        ))}
                      </div>
                    </div>
                    {r.comment && <p className="text-xs text-muted-foreground">{r.comment}</p>}
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
        </div>

        {/* Booking Panel */}
        <div className="space-y-4">
          <Card className="bg-card border-border sticky top-4">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Book a Slot</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {selectedSlot ? (
                <div className="p-3 rounded-lg bg-primary/10 border border-primary/30">
                  <div className="text-sm font-medium text-primary">Selected: Slot {slots?.find(s => s.id === selectedSlot)?.slotNumber}</div>
                  <div className="text-xs text-muted-foreground">₹{slots?.find(s => s.id === selectedSlot)?.pricePerHour}/hr</div>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">Select a slot from the grid</p>
              )}

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Your Vehicle</label>
                {vehicles && vehicles.length > 0 ? (
                  <div className="space-y-1.5">
                    {vehicles.map(v => (
                      <button key={v.id} onClick={() => setSelectedVehicle(v.id === selectedVehicle ? null : v.id)}
                        className={`w-full text-left p-2.5 rounded-lg border text-sm transition-colors ${selectedVehicle === v.id ? "border-primary bg-primary/10 text-primary" : "border-border hover:border-primary/50"}`}>
                        <div className="font-medium">{v.vehicleNumber}</div>
                        <div className="text-xs text-muted-foreground capitalize">{v.vehicleType} · {v.make} {v.model}</div>
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-muted-foreground">No vehicles added. <a href="/vehicles" className="text-primary">Add one</a></p>
                )}
              </div>

              {user ? (
                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90" disabled={!selectedSlot || !selectedVehicle || booking || success} onClick={handleBook}>
                  {booking ? "Booking..." : success ? "Booked!" : "Confirm Booking"}
                </Button>
              ) : (
                <Button className="w-full bg-primary text-primary-foreground" onClick={() => navigate("/login")}>
                  Sign in to Book
                </Button>
              )}

              <div className="text-xs text-muted-foreground text-center">No cancellation fee within 15 minutes</div>
            </CardContent>
          </Card>

          {/* Smart Recommendations */}
          {recommended && recommended.length > 0 && (
            <Card className="bg-card border-border">
              <CardHeader className="pb-3">
                <CardTitle className="text-xs uppercase tracking-wide text-muted-foreground">Smart Recommendations</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {recommended.slice(0, 3).map(slot => (
                  <div key={slot.id} className="flex items-center justify-between text-sm p-2 rounded-lg bg-muted/20">
                    <div>
                      <div className="font-medium">{slot.slotNumber}</div>
                      <div className="text-xs text-muted-foreground capitalize">{slot.vehicleType}</div>
                    </div>
                    <div className="text-primary font-medium text-xs">₹{slot.pricePerHour}/hr</div>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
