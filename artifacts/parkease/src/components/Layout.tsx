import { Link, useLocation } from "wouter";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  LayoutDashboard, Search, Car, CalendarCheck, CreditCard, Star, Bell, Heart,
  Trophy, Users, MapPin, BarChart3, Settings, LogOut, Menu, X, ChevronRight,
  Layers, ShieldCheck
} from "lucide-react";
import { useState } from "react";

const userNavItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/search", label: "Find Parking", icon: Search },
  { href: "/bookings", label: "My Bookings", icon: CalendarCheck },
  { href: "/vehicles", label: "My Vehicles", icon: Car },
  { href: "/payments", label: "Payments", icon: CreditCard },
  { href: "/memberships", label: "Membership", icon: Star },
  { href: "/favorites", label: "Favorites", icon: Heart },
  { href: "/loyalty", label: "Rewards", icon: Trophy },
  { href: "/notifications", label: "Notifications", icon: Bell },
  { href: "/profile", label: "Profile", icon: Settings },
];

const providerNavItems = [
  { href: "/provider/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/provider/locations", label: "My Locations", icon: MapPin },
  { href: "/notifications", label: "Notifications", icon: Bell },
  { href: "/profile", label: "Profile", icon: Settings },
];

const adminNavItems = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/locations", label: "Locations", icon: MapPin },
  { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();
  const [location] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems = user?.role === "admin" ? adminNavItems
    : user?.role === "provider" ? providerNavItems
    : userNavItems;

  const roleColor = user?.role === "admin" ? "bg-red-500/20 text-red-400 border-red-500/30"
    : user?.role === "provider" ? "bg-amber-500/20 text-amber-400 border-amber-500/30"
    : "bg-primary/20 text-primary border-primary/30";

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 bg-black/60 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 flex flex-col w-64 bg-sidebar border-r border-sidebar-border transition-transform duration-200 ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>
        {/* Logo */}
        <div className="flex items-center gap-3 px-5 py-5 border-b border-sidebar-border">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shrink-0">
            <Layers className="w-4 h-4 text-primary-foreground" />
          </div>
          <div>
            <span className="text-lg font-bold text-foreground tracking-tight">ParkEase</span>
            <div className="text-xs text-muted-foreground leading-none mt-0.5">Smart Parking</div>
          </div>
        </div>

        {/* User info */}
        {user && (
          <div className="px-4 py-4 border-b border-sidebar-border">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                <span className="text-sm font-semibold text-primary">{user.name.charAt(0).toUpperCase()}</span>
              </div>
              <div className="min-w-0">
                <div className="text-sm font-medium text-foreground truncate">{user.name}</div>
                <Badge variant="outline" className={`text-xs mt-0.5 ${roleColor} border`}>
                  {user.role}
                </Badge>
              </div>
            </div>
          </div>
        )}

        {/* Nav items */}
        <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-0.5">
          {navItems.map(({ href, label, icon: Icon }) => {
            const active = location === href || location.startsWith(href + "/");
            return (
              <Link key={href} href={href}>
                <a onClick={() => setSidebarOpen(false)} className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${active ? "bg-sidebar-primary text-sidebar-primary-foreground" : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"}`}>
                  <Icon className="w-4 h-4 shrink-0" />
                  {label}
                  {active && <ChevronRight className="w-3 h-3 ml-auto" />}
                </a>
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="p-3 border-t border-sidebar-border">
          <button
            onClick={logout}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-md text-sm font-medium text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="flex items-center gap-4 px-4 sm:px-6 py-4 border-b border-border bg-card/50 backdrop-blur-sm shrink-0">
          <button className="lg:hidden p-1.5 rounded-md hover:bg-accent/10" onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <ShieldCheck className="w-4 h-4 text-primary" />
            <span>Secure &amp; Verified Platform</span>
          </div>
          <div className="ml-auto flex items-center gap-3">
            {user && (
              <Link href="/notifications">
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                  <Bell className="w-4 h-4" />
                </Button>
              </Link>
            )}
            {user?.membershipStatus && (
              <Badge className="bg-primary/20 text-primary border border-primary/30 text-xs hidden sm:flex">
                {user.membershipStatus}
              </Badge>
            )}
          </div>
        </header>
        <div className="flex-1 overflow-y-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
