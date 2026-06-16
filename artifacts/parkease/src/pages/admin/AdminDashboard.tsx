import { useGetAnalyticsDashboard, useGetRevenueAnalytics, useGetBookingsSummary } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Users, MapPin, CalendarCheck, TrendingUp, CreditCard, Star } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const COLORS = ["#60a5fa", "#34d399", "#fbbf24", "#f87171", "#a78bfa"];

export default function AdminDashboard() {
  const { data: analytics, isLoading } = useGetAnalyticsDashboard();
  const { data: revenueData } = useGetRevenueAnalytics();
  const { data: bookingsSummary } = useGetBookingsSummary();

  const stats = analytics ? [
    { label: "Total Users", value: analytics.totalUsers, icon: Users, color: "text-blue-400" },
    { label: "Locations", value: analytics.totalLocations, icon: MapPin, color: "text-green-400" },
    { label: "Total Bookings", value: analytics.totalBookings, icon: CalendarCheck, color: "text-primary" },
    { label: "Revenue", value: `₹${analytics.totalRevenue}`, icon: TrendingUp, color: "text-amber-400" },
    { label: "Active Now", value: analytics.activeBookings, icon: CreditCard, color: "text-emerald-400" },
    { label: "Occupancy", value: `${analytics.occupancyRate?.toFixed(0) || 0}%`, icon: Star, color: "text-yellow-400" },
  ] : [];

  const vehicleTypeData = bookingsSummary?.byVehicleType?.map(v => ({ name: v.vehicleType, value: v.count })) || [];
  const locationData = bookingsSummary?.byLocation?.slice(0, 6).map(l => ({ name: l.locationName.slice(0, 12), value: l.count })) || [];
  const revenueChartData = revenueData?.slice(-6) || [];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <p className="text-muted-foreground text-sm mt-1">Platform overview and analytics</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {isLoading ? Array(6).fill(0).map((_, i) => <Skeleton key={i} className="h-24 w-full" />) :
          stats.map(({ label, value, icon: Icon, color }) => (
            <Card key={label} className="bg-card border-border">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-muted-foreground uppercase tracking-wide">{label}</span>
                  <Icon className={`w-4 h-4 ${color}`} />
                </div>
                <div className="text-xl font-bold">{value}</div>
              </CardContent>
            </Card>
          ))
        }
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Revenue chart */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Recent Revenue Trend</CardTitle>
          </CardHeader>
          <CardContent>
            {!revenueData ? <Skeleton className="h-48 w-full" /> : (
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={revenueChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="date" tick={{ fill: "#94a3b8", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#94a3b8", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: "#1e2a3a", border: "1px solid #2d3f54", borderRadius: "8px", color: "#e2e8f0" }} />
                  <Bar dataKey="revenue" fill="#60a5fa" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        {/* Bookings by vehicle type */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Bookings by Vehicle Type</CardTitle>
          </CardHeader>
          <CardContent>
            {!bookingsSummary ? <Skeleton className="h-48 w-full" /> : (
              <div className="flex items-center gap-6">
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie data={vehicleTypeData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} paddingAngle={3}>
                      {vehicleTypeData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                    </Pie>
                    <Tooltip contentStyle={{ backgroundColor: "#1e2a3a", border: "1px solid #2d3f54", borderRadius: "8px", color: "#e2e8f0" }} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="space-y-2 shrink-0">
                  {vehicleTypeData.map((d, i) => (
                    <div key={d.name} className="flex items-center gap-2 text-xs">
                      <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                      <span className="text-muted-foreground capitalize">{d.name}</span>
                      <span className="font-medium">{d.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Top locations */}
      {analytics?.topLocations && analytics.topLocations.length > 0 && (
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Top Performing Locations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {analytics.topLocations.slice(0, 5).map((loc, i) => (
                <div key={loc.id} className="flex items-center gap-4">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary">{i + 1}</div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate">{loc.name}</div>
                    <div className="text-xs text-muted-foreground">{loc.bookingCount} bookings · ₹{loc.revenue} revenue</div>
                  </div>
                  <div className="text-sm font-bold text-primary">₹{loc.revenue}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
