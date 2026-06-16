import { useListBookings, useCancelBooking, getListBookingsQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { CalendarCheck, Car, MapPin, QrCode, X } from "lucide-react";
import { Link } from "wouter";

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    active: "bg-green-500/20 text-green-400 border-green-500/30",
    completed: "bg-blue-500/20 text-blue-400 border-blue-500/30",
    cancelled: "bg-red-500/20 text-red-400 border-red-500/30",
    pending: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  };
  return <Badge className={`text-xs border ${map[status] || "bg-muted"}`}>{status}</Badge>;
}

export default function Bookings() {
  const { data: bookings, isLoading } = useListBookings();
  const cancelMutation = useCancelBooking();
  const queryClient = useQueryClient();

  const handleCancel = async (id: number) => {
    if (!confirm("Cancel this booking?")) return;
    await cancelMutation.mutateAsync({ id });
    queryClient.invalidateQueries({ queryKey: getListBookingsQueryKey() });
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">My Bookings</h1>
          <p className="text-muted-foreground text-sm mt-1">{bookings?.length || 0} total bookings</p>
        </div>
        <Link href="/search">
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90 text-sm">Book a Slot</Button>
        </Link>
      </div>

      {isLoading ? (
        <div className="space-y-3">{Array(4).fill(0).map((_, i) => <Skeleton key={i} className="h-32 w-full" />)}</div>
      ) : (bookings || []).length === 0 ? (
        <div className="text-center py-20 text-muted-foreground">
          <CalendarCheck className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p>No bookings yet</p>
          <Link href="/search"><Button variant="outline" className="mt-4 border-border">Find Parking</Button></Link>
        </div>
      ) : (
        <div className="space-y-4">
          {(bookings || []).map(b => (
            <Card key={b.id} className="bg-card border-border">
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-11 h-11 rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
                      <Car className="w-5 h-5 text-primary" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="font-semibold truncate">{b.locationName || `Location #${b.locationId}`}</span>
                        <StatusBadge status={b.status} />
                      </div>
                      <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />Slot {b.slotNumber || "—"}</span>
                        <span>Vehicle: {b.vehicleNumber || "—"}</span>
                        <span>Amount: <span className="text-foreground font-medium">₹{b.totalAmount}</span></span>
                      </div>
                      <div className="flex flex-wrap gap-3 text-xs text-muted-foreground mt-1">
                        <span>Start: {new Date(b.startTime).toLocaleString()}</span>
                        {b.endTime && <span>End: {new Date(b.endTime).toLocaleString()}</span>}
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    {b.status === "active" && (
                      <Button variant="ghost" size="sm" className="text-xs text-destructive hover:text-destructive hover:bg-destructive/10 h-7 px-2" onClick={() => handleCancel(b.id)}>
                        <X className="w-3 h-3 mr-1" />Cancel
                      </Button>
                    )}
                    <Link href={`/bookings/${b.id}`}>
                      <Button variant="outline" size="sm" className="text-xs h-7 border-border">Details</Button>
                    </Link>
                  </div>
                </div>
                {b.qrCode && (
                  <div className="mt-4 pt-4 border-t border-border flex items-center gap-3">
                    <QrCode className="w-4 h-4 text-muted-foreground" />
                    <div className="font-mono text-xs bg-muted/50 px-3 py-1.5 rounded border border-border tracking-widest">{b.qrCode}</div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
