import { useListParkingLocations, useListBookings } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { MapPin, Car, CalendarCheck, TrendingUp, Plus } from "lucide-react";
import { Link } from "wouter";
import { useAuth } from "@/lib/auth";

export default function ProviderDashboard() {
  const { user } = useAuth();
  const { data: locations, isLoading: lLoading } = useListParkingLocations();
  const { data: bookings, isLoading: bLoading } = useListBookings();

  const totalSlots = locations?.reduce((s, l) => s + l.totalSlots, 0) || 0;
  const availableSlots = locations?.reduce((s, l) => s + l.availableSlots, 0) || 0;
  const totalRevenue = bookings?.filter(b => b.status === "completed").reduce((s, b) => s + b.totalAmount, 0) || 0;
  const activeBookings = bookings?.filter(b => b.status === "active") || [];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Provider Dashboard</h1>
          <p className="text-muted-foreground text-sm mt-1">Manage your parking locations and bookings</p>
        </div>
        <Link href="/provider/locations">
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90 text-sm">
            <Plus className="w-4 h-4 mr-2" />Add Location
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "My Locations", value: locations?.length || 0, icon: MapPin, color: "text-primary" },
          { label: "Total Slots", value: totalSlots, icon: Car, color: "text-blue-400" },
          { label: "Active Bookings", value: activeBookings.length, icon: CalendarCheck, color: "text-green-400" },
          { label: "Revenue (completed)", value: `₹${totalRevenue}`, icon: TrendingUp, color: "text-amber-400" },
        ].map(({ label, value, icon: Icon, color }) => (
          <Card key={label} className="bg-card border-border">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs text-muted-foreground uppercase tracking-wide">{label}</span>
                <Icon className={`w-4 h-4 ${color}`} />
              </div>
              {lLoading || bLoading ? <Skeleton className="h-7 w-16" /> : <div className="text-2xl font-bold">{value}</div>}
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Locations */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-3 flex flex-row items-center justify-between">
            <CardTitle className="text-base">My Locations</CardTitle>
            <Link href="/provider/locations"><Button variant="ghost" size="sm" className="text-xs">View all</Button></Link>
          </CardHeader>
          <CardContent className="space-y-3">
            {lLoading ? Array(3).fill(0).map((_, i) => <Skeleton key={i} className="h-16 w-full" />) :
              (locations || []).slice(0, 4).map(loc => (
                <div key={loc.id} className="flex items-center gap-3 p-3 rounded-lg bg-muted/30 border border-border">
                  <div className="w-9 h-9 rounded-lg bg-primary/20 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate">{loc.name}</div>
                    <div className="text-xs text-muted-foreground">{loc.availableSlots}/{loc.totalSlots} slots · ₹{loc.pricePerHour}/hr</div>
                  </div>
                  <Badge className={`text-xs border-0 ${loc.availableSlots > 0 ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"}`}>
                    {loc.availableSlots > 0 ? "Open" : "Full"}
                  </Badge>
                </div>
              ))
            }
            {!lLoading && (locations || []).length === 0 && (
              <p className="text-sm text-muted-foreground text-center py-4">No locations yet</p>
            )}
          </CardContent>
        </Card>

        {/* Recent Bookings */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Recent Bookings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {bLoading ? Array(4).fill(0).map((_, i) => <Skeleton key={i} className="h-12 w-full" />) :
              (bookings || []).slice(0, 5).map(b => (
                <div key={b.id} className="flex items-center gap-3 px-2 py-2">
                  <div className={`w-2 h-2 rounded-full shrink-0 ${b.status === "active" ? "bg-green-400" : b.status === "completed" ? "bg-blue-400" : "bg-red-400"}`} />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium">{b.locationName || `Booking #${b.id}`}</div>
                    <div className="text-xs text-muted-foreground">{new Date(b.createdAt).toLocaleDateString()}</div>
                  </div>
                  <div className="text-sm font-medium text-primary">₹{b.totalAmount}</div>
                </div>
              ))
            }
          </CardContent>
        </Card>
      </div>

      {/* Slot availability */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Slot Availability Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-1.5 mb-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Available Slots</span>
              <span className="font-medium">{availableSlots} / {totalSlots}</span>
            </div>
            <div className="w-full bg-muted rounded-full h-3">
              <div className="bg-primary h-3 rounded-full transition-all" style={{ width: totalSlots ? `${(availableSlots / totalSlots) * 100}%` : "0%" }} />
            </div>
          </div>
          <p className="text-xs text-muted-foreground">{totalSlots - availableSlots} slots currently occupied</p>
        </CardContent>
      </Card>
    </div>
  );
}
