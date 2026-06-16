import { useState } from "react";
import { useListParkingLocations, useUpdateParkingLocation, useDeleteParkingLocation, getListParkingLocationsQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { MapPin, Search, Trash2, Zap } from "lucide-react";

export default function AdminLocations() {
  const { data: locations, isLoading } = useListParkingLocations();
  const updateMutation = useUpdateParkingLocation();
  const deleteMutation = useDeleteParkingLocation();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");

  const filtered = (locations || []).filter(l =>
    l.name.toLowerCase().includes(search.toLowerCase()) ||
    l.city.toLowerCase().includes(search.toLowerCase())
  );

  const handleToggleVerified = async (id: number, current: boolean) => {
    await updateMutation.mutateAsync({ id, data: { isVerified: !current } as any });
    queryClient.invalidateQueries({ queryKey: getListParkingLocationsQueryKey() });
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this location?")) return;
    await deleteMutation.mutateAsync({ id });
    queryClient.invalidateQueries({ queryKey: getListParkingLocationsQueryKey() });
  };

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
        <h1 className="text-2xl font-bold">Location Management</h1>
        <p className="text-muted-foreground text-sm mt-1">{locations?.length || 0} parking locations</p>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input placeholder="Search locations..." className="pl-10 bg-card border-border" value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      {isLoading ? (
        <div className="space-y-3">{Array(5).fill(0).map((_, i) => <Skeleton key={i} className="h-28 w-full" />)}</div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20 text-muted-foreground">
          <MapPin className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p>No locations found</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map(loc => (
            <div key={loc.id} className="flex items-center gap-4 p-4 rounded-xl border border-border bg-card hover:border-primary/30 transition-colors">
              <div className="w-11 h-11 rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <span className="font-semibold">{loc.name}</span>
                  <Badge className={`text-xs border-0 ${typeColors[loc.locationType ?? ""] || "bg-muted"} capitalize`}>{loc.locationType?.replace("_", " ")}</Badge>
                  {(loc as any).isVerified && <Badge className="text-xs bg-green-500/20 text-green-400 border-0">Verified</Badge>}
                </div>
                <div className="text-xs text-muted-foreground">{loc.address}, {loc.city} · {loc.availableSlots}/{loc.totalSlots} slots · ₹{loc.pricePerHour}/hr</div>
                <div className="flex gap-2 mt-1.5">
                  {loc.isCovered && <Badge className="text-[10px] bg-blue-500/20 text-blue-400 border-0">Covered</Badge>}
                  {loc.hasEVCharging && <Badge className="text-[10px] bg-emerald-500/20 text-emerald-400 border-0"><Zap className="w-2.5 h-2.5 mr-0.5" />EV</Badge>}
                  {loc.hasVIP && <Badge className="text-[10px] bg-amber-500/20 text-amber-400 border-0">VIP</Badge>}
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Button variant="outline" size="sm" className="h-7 text-xs border-border" onClick={() => handleToggleVerified(loc.id, (loc as any).isVerified)}>
                  {(loc as any).isVerified ? "Unverify" : "Verify"}
                </Button>
                <Button variant="ghost" size="sm" className="h-7 w-7 p-0 text-muted-foreground hover:text-destructive" onClick={() => handleDelete(loc.id)}>
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
