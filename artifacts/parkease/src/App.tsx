import { Switch, Route, Redirect } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/lib/auth";
import NotFound from "@/pages/not-found";

import Home from "@/pages/Home";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import Dashboard from "@/pages/Dashboard";
import SearchPage from "@/pages/Search";
import LocationDetail from "@/pages/LocationDetail";
import Bookings from "@/pages/Bookings";
import BookingDetail from "@/pages/BookingDetail";
import Vehicles from "@/pages/Vehicles";
import Payments from "@/pages/Payments";
import Memberships from "@/pages/Memberships";
import Notifications from "@/pages/Notifications";
import Loyalty from "@/pages/Loyalty";
import Favorites from "@/pages/Favorites";
import Profile from "@/pages/Profile";
import ProviderDashboard from "@/pages/provider/ProviderDashboard";
import ProviderLocations from "@/pages/provider/ProviderLocations";
import ProviderSlots from "@/pages/provider/ProviderSlots";
import AdminDashboard from "@/pages/admin/AdminDashboard";
import AdminUsers from "@/pages/admin/AdminUsers";
import AdminLocations from "@/pages/admin/AdminLocations";
import AdminAnalytics from "@/pages/admin/AdminAnalytics";
import Layout from "@/components/Layout";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1, staleTime: 30_000 },
  },
});

function ProtectedRoute({ children, roles }: { children: React.ReactNode; roles?: string[] }) {
  const { user, isLoading } = useAuth();
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-background">
        <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }
  if (!user) return <Redirect to="/login" />;
  if (roles && !roles.includes(user.role)) {
    const dest = user.role === "admin" ? "/admin/dashboard" : user.role === "provider" ? "/provider/dashboard" : "/dashboard";
    return <Redirect to={dest} />;
  }
  return <>{children}</>;
}

function AppRoutes() {
  const { user } = useAuth();
  const authedRedirect = user?.role === "admin" ? "/admin/dashboard" : user?.role === "provider" ? "/provider/dashboard" : "/dashboard";

  return (
    <Switch>
      {/* Public */}
      <Route path="/" component={Home} />
      <Route path="/login">{user ? <Redirect to={authedRedirect} /> : <Login />}</Route>
      <Route path="/register">{user ? <Redirect to={authedRedirect} /> : <Register />}</Route>

      {/* Shared protected */}
      <Route path="/search">
        <ProtectedRoute><Layout><SearchPage /></Layout></ProtectedRoute>
      </Route>
      <Route path="/locations/:id">
        <ProtectedRoute><Layout><LocationDetail /></Layout></ProtectedRoute>
      </Route>
      <Route path="/bookings/:id">
        <ProtectedRoute><Layout><BookingDetail /></Layout></ProtectedRoute>
      </Route>
      <Route path="/bookings">
        <ProtectedRoute><Layout><Bookings /></Layout></ProtectedRoute>
      </Route>
      <Route path="/vehicles">
        <ProtectedRoute><Layout><Vehicles /></Layout></ProtectedRoute>
      </Route>
      <Route path="/payments">
        <ProtectedRoute><Layout><Payments /></Layout></ProtectedRoute>
      </Route>
      <Route path="/memberships">
        <ProtectedRoute><Layout><Memberships /></Layout></ProtectedRoute>
      </Route>
      <Route path="/notifications">
        <ProtectedRoute><Layout><Notifications /></Layout></ProtectedRoute>
      </Route>
      <Route path="/loyalty">
        <ProtectedRoute><Layout><Loyalty /></Layout></ProtectedRoute>
      </Route>
      <Route path="/favorites">
        <ProtectedRoute><Layout><Favorites /></Layout></ProtectedRoute>
      </Route>
      <Route path="/profile">
        <ProtectedRoute><Layout><Profile /></Layout></ProtectedRoute>
      </Route>

      {/* User */}
      <Route path="/dashboard">
        <ProtectedRoute roles={["user"]}><Layout><Dashboard /></Layout></ProtectedRoute>
      </Route>

      {/* Provider */}
      <Route path="/provider/dashboard">
        <ProtectedRoute roles={["provider"]}><Layout><ProviderDashboard /></Layout></ProtectedRoute>
      </Route>
      <Route path="/provider/locations/:id/slots">
        <ProtectedRoute roles={["provider"]}><Layout><ProviderSlots /></Layout></ProtectedRoute>
      </Route>
      <Route path="/provider/locations">
        <ProtectedRoute roles={["provider"]}><Layout><ProviderLocations /></Layout></ProtectedRoute>
      </Route>

      {/* Admin */}
      <Route path="/admin/dashboard">
        <ProtectedRoute roles={["admin"]}><Layout><AdminDashboard /></Layout></ProtectedRoute>
      </Route>
      <Route path="/admin/users">
        <ProtectedRoute roles={["admin"]}><Layout><AdminUsers /></Layout></ProtectedRoute>
      </Route>
      <Route path="/admin/locations">
        <ProtectedRoute roles={["admin"]}><Layout><AdminLocations /></Layout></ProtectedRoute>
      </Route>
      <Route path="/admin/analytics">
        <ProtectedRoute roles={["admin"]}><Layout><AdminAnalytics /></Layout></ProtectedRoute>
      </Route>

      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <AppRoutes />
          <Toaster />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}
