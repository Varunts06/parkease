import { useRoute, useLocation } from "wouter";
import { useGetBooking } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, QrCode, MapPin, Car, Clock } from "lucide-react";

export default function BookingDetail() {
  const [, params] = useRoute("/bookings/:id");
  const [, navigate] = useLocation();
  const id = parseInt(params?.id || "0");
  const { data: booking, isLoading } = useGetBooking(id);

  const statusColor: Record<string, string> = {
    active: "bg-green-500/20 text-green-400 border-green-500/30",
    completed: "bg-blue-500/20 text-blue-400 border-blue-500/30",
    cancelled: "bg-red-500/20 text-red-400 border-red-500/30",
    pending: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  };

  if (isLoading) return <div className="p-6"><Skeleton className="h-64 w-full" /></div>;
  if (!booking) return <div className="p-6 text-muted-foreground">Booking not found.</div>;

  return (
    <div className="p-6 max-w-2xl space-y-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" onClick={() => navigate("/bookings")} className="p-1.5">
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div>
          <h1 className="text-xl font-bold">Booking #{booking.id}</h1>
          <p className="text-sm text-muted-foreground">{new Date(booking.createdAt).toLocaleDateString()}</p>
        </div>
        <Badge className={`ml-auto text-xs border ${statusColor[booking.status] || "bg-muted"}`}>{booking.status}</Badge>
      </div>

      {/* QR Code */}
      {booking.qrCode && (
        <Card className="bg-gradient-to-br from-primary/20 to-primary/5 border-primary/30">
          <CardContent className="p-6 text-center">
            <QrCode className="w-16 h-16 mx-auto mb-3 text-primary" />
            <div className="font-mono text-lg font-bold tracking-widest text-primary mb-1">{booking.qrCode}</div>
            <p className="text-xs text-muted-foreground">Show this code at entry and exit</p>
          </CardContent>
        </Card>
      )}

      {/* Details */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Booking Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {[
            { label: "Location", value: booking.locationName || `Location #${booking.locationId}`, icon: MapPin },
            { label: "Slot", value: booking.slotNumber || `Slot #${booking.slotId}`, icon: Car },
            { label: "Vehicle", value: booking.vehicleNumber || `Vehicle #${booking.vehicleId}`, icon: Car },
            { label: "Start Time", value: new Date(booking.startTime).toLocaleString(), icon: Clock },
            { label: "End Time", value: booking.endTime ? new Date(booking.endTime).toLocaleString() : "Ongoing", icon: Clock },
          ].map(({ label, value, icon: Icon }) => (
            <div key={label} className="flex items-center gap-3">
              <Icon className="w-4 h-4 text-muted-foreground shrink-0" />
              <span className="text-sm text-muted-foreground w-24 shrink-0">{label}</span>
              <span className="text-sm font-medium">{value}</span>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Payment summary */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Payment Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Parking Charge</span>
              <span>₹{booking.totalAmount}</span>
            </div>
            {booking.penaltyAmount && (
              <div className="flex justify-between text-sm">
                <span className="text-destructive">Late Exit Penalty</span>
                <span className="text-destructive">₹{booking.penaltyAmount}</span>
              </div>
            )}
            <div className="flex justify-between text-sm font-semibold pt-2 border-t border-border">
              <span>Total</span>
              <span className="text-primary">₹{booking.totalAmount + (booking.penaltyAmount || 0)}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
