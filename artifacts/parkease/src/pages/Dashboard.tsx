import { useAuth } from "@/lib/auth";
import { useListBookings, useListNotifications, useGetLoyaltyPoints } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { CalendarCheck, Trophy, Bell, Car, Activity } from "lucide-react";
import { Link } from "wouter";

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    active: "bg-green-500/20 text-green-400 border-green-500/30",
    completed: "bg-blue-500/20 text-blue-400 border-blue-500/30",
    cancelled: "bg-red-500/20 text-red-400 border-red-500/30",
    pending: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  };
  return <Badge className={`text-xs border ${map[status] || "bg-muted text-muted-foreground"}`}>{status}</Badge>;
}

export default function Dashboard() {
  const { user } = useAuth();
  const { data: bookings, isLoading: bLoading } = useListBookings();
  const { data: notifications, isLoading: nLoading } = useListNotifications();
  const { data: loyalty, isLoading: lLoading } = useGetLoyaltyPoints();

  const activeBookings = bookings?.filter(b => b.status === "active") || [];
  const recentBookings = bookings?.slice(0, 5) || [];
  const unreadNotifications = notifications?.filter(n => !n.isRead) || [];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Welcome back, {user?.name?.split(" ")[0]}</h1>
        <p className="text-muted-foreground text-sm mt-1">Here's what's happening with your parking today</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Active Bookings", value: activeBookings.length, icon: Activity, color: "text-green-400" },
          { label: "Total Bookings", value: bookings?.length || 0, icon: CalendarCheck, color: "text-primary" },
          { label: "Loyalty Points", value: loyalty?.points || 0, icon: Trophy, color: "text-amber-400" },
          { label: "Unread Alerts", value: unreadNotifications.length, icon: Bell, color: "text-red-400" },
        ].map(({ label, value, icon: Icon, color }) => (
          <Card key={label} className="bg-card border-border">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs text-muted-foreground font-medium uppercase tracking-wide">{label}</span>
                <Icon className={`w-4 h-4 ${color}`} />
              </div>
              {bLoading || lLoading || nLoading ? (
                <Skeleton className="h-7 w-12" />
              ) : (
                <div className="text-2xl font-bold">{value}</div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Active Bookings */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-3 flex flex-row items-center justify-between">
            <CardTitle className="text-base">Active Bookings</CardTitle>
            <Link href="/bookings"><Button variant="ghost" size="sm" className="text-xs text-muted-foreground">View all</Button></Link>
          </CardHeader>
          <CardContent className="space-y-3">
            {bLoading ? (
              Array(2).fill(0).map((_, i) => <Skeleton key={i} className="h-16 w-full" />)
            ) : activeBookings.length === 0 ? (
              <div className="text-center py-6 text-muted-foreground text-sm">No active bookings</div>
            ) : activeBookings.map(b => (
              <div key={b.id} className="flex items-center gap-3 p-3 rounded-lg bg-muted/30 border border-border">
                <div className="w-9 h-9 rounded-lg bg-green-500/20 flex items-center justify-center shrink-0">
                  <Car className="w-4 h-4 text-green-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate">{b.locationName || `Location #${b.locationId}`}</div>
                  <div className="text-xs text-muted-foreground">Slot {b.slotNumber} · ₹{b.totalAmount}</div>
                </div>
                <StatusBadge status={b.status} />
              </div>
            ))}
            <Link href="/search">
              <Button className="w-full mt-2 bg-primary text-primary-foreground hover:bg-primary/90 text-sm">Book a Slot</Button>
            </Link>
          </CardContent>
        </Card>

        {/* Recent Bookings */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-3 flex flex-row items-center justify-between">
            <CardTitle className="text-base">Booking History</CardTitle>
            <Link href="/bookings"><Button variant="ghost" size="sm" className="text-xs text-muted-foreground">View all</Button></Link>
          </CardHeader>
          <CardContent className="space-y-2">
            {bLoading ? (
              Array(4).fill(0).map((_, i) => <Skeleton key={i} className="h-12 w-full" />)
            ) : recentBookings.length === 0 ? (
              <div className="text-center py-6 text-muted-foreground text-sm">No bookings yet</div>
            ) : recentBookings.map(b => (
              <div key={b.id} className="flex items-center gap-3 px-2 py-2">
                <div className={`w-2 h-2 rounded-full shrink-0 ${b.status === "active" ? "bg-green-400" : b.status === "completed" ? "bg-blue-400" : "bg-red-400"}`} />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate">{b.locationName || `Booking #${b.id}`}</div>
                  <div className="text-xs text-muted-foreground">{new Date(b.createdAt).toLocaleDateString()}</div>
                </div>
                <div className="text-sm font-medium text-right shrink-0">₹{b.totalAmount}</div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Loyalty + Notifications row */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Loyalty */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2"><Trophy className="w-4 h-4 text-amber-400" /> Loyalty Rewards</CardTitle>
          </CardHeader>
          <CardContent>
            {lLoading ? <Skeleton className="h-20 w-full" /> : (
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-2xl font-bold text-amber-400">{loyalty?.points || 0}</span>
                  <span className="text-sm text-muted-foreground self-end">points</span>
                </div>
                <div className="text-xs text-muted-foreground mb-3">{loyalty?.totalBookings || 0} total bookings · {loyalty?.freeHoursEarned || 0} free hours earned</div>
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Progress to next reward</span>
                    <span>{loyalty?.totalBookings || 0}/{loyalty?.nextMilestone || 100}</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-amber-400 h-2 rounded-full transition-all" style={{ width: `${Math.min(100, ((loyalty?.totalBookings || 0) / (loyalty?.nextMilestone || 100)) * 100)}%` }} />
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-3 flex flex-row items-center justify-between">
            <CardTitle className="text-base flex items-center gap-2"><Bell className="w-4 h-4" /> Notifications</CardTitle>
            <Link href="/notifications"><Button variant="ghost" size="sm" className="text-xs text-muted-foreground">View all</Button></Link>
          </CardHeader>
          <CardContent className="space-y-2">
            {nLoading ? (
              Array(3).fill(0).map((_, i) => <Skeleton key={i} className="h-12 w-full" />)
            ) : unreadNotifications.slice(0, 3).length === 0 ? (
              <div className="text-center py-6 text-muted-foreground text-sm">All caught up!</div>
            ) : unreadNotifications.slice(0, 3).map(n => (
              <div key={n.id} className="flex gap-2 p-2 rounded-lg bg-primary/5 border border-primary/20">
                <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                <div className="min-w-0">
                  <div className="text-sm font-medium">{n.title}</div>
                  <div className="text-xs text-muted-foreground truncate">{n.message}</div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
