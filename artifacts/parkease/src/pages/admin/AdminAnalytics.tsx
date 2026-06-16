import { useGetAnalyticsDashboard, useGetRevenueAnalytics, useGetBookingsSummary } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, Legend } from "recharts";

const COLORS = ["#60a5fa", "#34d399", "#fbbf24", "#f87171", "#a78bfa", "#fb923c"];

export default function AdminAnalytics() {
  const { data: analytics, isLoading } = useGetAnalyticsDashboard();
  const { data: revenueData, isLoading: rLoading } = useGetRevenueAnalytics();
  const { data: bookingsSummary, isLoading: bLoading } = useGetBookingsSummary();

  const vehicleTypeData = bookingsSummary?.byVehicleType?.map(v => ({ name: v.vehicleType, value: v.count, revenue: v.revenue })) || [];
  const locationData = bookingsSummary?.byLocation?.slice(0, 6).map(l => ({ name: l.locationName.slice(0, 14), value: l.count, revenue: l.revenue })) || [];
  const peakHoursData = bookingsSummary?.peakHours?.map(h => ({ name: `${h.hour}:00`, value: h.count })) || [];
  const revenueChartData = revenueData || [];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Analytics</h1>
        <p className="text-muted-foreground text-sm mt-1">Platform-wide statistics and trends</p>
      </div>

      {/* Summary */}
      {isLoading ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">{Array(4).fill(0).map((_, i) => <Skeleton key={i} className="h-24" />)}</div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Total Revenue", value: `₹${analytics?.totalRevenue || 0}` },
            { label: "Total Bookings", value: analytics?.totalBookings || 0 },
            { label: "Active Users", value: analytics?.totalUsers || 0 },
            { label: "Occupancy Rate", value: `${analytics?.occupancyRate?.toFixed(0) || 0}%` },
          ].map(({ label, value }) => (
            <Card key={label} className="bg-card border-border">
              <CardContent className="p-4">
                <div className="text-xs text-muted-foreground uppercase tracking-wide mb-2">{label}</div>
                <div className="text-2xl font-bold">{value}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Revenue Trend */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Revenue Trend</CardTitle>
        </CardHeader>
        <CardContent>
          {rLoading ? <Skeleton className="h-56 w-full" /> : (
            <ResponsiveContainer width="100%" height={230}>
              <LineChart data={revenueChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="date" tick={{ fill: "#94a3b8", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#94a3b8", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: "#1e2a3a", border: "1px solid #2d3f54", borderRadius: "8px", color: "#e2e8f0" }} />
                <Line type="monotone" dataKey="revenue" stroke="#60a5fa" strokeWidth={2} dot={{ fill: "#60a5fa", r: 3 }} name="Revenue (₹)" />
                <Line type="monotone" dataKey="bookings" stroke="#34d399" strokeWidth={2} dot={{ fill: "#34d399", r: 3 }} name="Bookings" />
                <Legend wrapperStyle={{ color: "#94a3b8", fontSize: 12 }} />
              </LineChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Bookings by vehicle */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Bookings by Vehicle Type</CardTitle>
          </CardHeader>
          <CardContent>
            {bLoading ? <Skeleton className="h-56 w-full" /> : vehicleTypeData.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground text-sm">No data available</div>
            ) : (
              <ResponsiveContainer width="100%" height={230}>
                <BarChart data={vehicleTypeData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="name" tick={{ fill: "#94a3b8", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#94a3b8", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: "#1e2a3a", border: "1px solid #2d3f54", borderRadius: "8px", color: "#e2e8f0" }} />
                  <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                    {vehicleTypeData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        {/* Peak hours */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Peak Booking Hours</CardTitle>
          </CardHeader>
          <CardContent>
            {bLoading ? <Skeleton className="h-56 w-full" /> : peakHoursData.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground text-sm">No data available</div>
            ) : (
              <ResponsiveContainer width="100%" height={230}>
                <BarChart data={peakHoursData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="name" tick={{ fill: "#94a3b8", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#94a3b8", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: "#1e2a3a", border: "1px solid #2d3f54", borderRadius: "8px", color: "#e2e8f0" }} />
                  <Bar dataKey="value" fill="#fbbf24" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Top locations */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Top Locations by Bookings</CardTitle>
        </CardHeader>
        <CardContent>
          {bLoading ? <Skeleton className="h-48 w-full" /> : locationData.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground text-sm">No data available</div>
          ) : (
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={locationData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis type="number" tick={{ fill: "#94a3b8", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis dataKey="name" type="category" tick={{ fill: "#94a3b8", fontSize: 10 }} axisLine={false} tickLine={false} width={100} />
                <Tooltip contentStyle={{ backgroundColor: "#1e2a3a", border: "1px solid #2d3f54", borderRadius: "8px", color: "#e2e8f0" }} />
                <Bar dataKey="value" fill="#34d399" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
