import { useState } from "react";
import { useListParkingLocations, useCreateParkingLocation, useDeleteParkingLocation, getListParkingLocationsQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { MapPin, Plus, Trash2, Zap, Car, Edit } from "lucide-react";
import { Link } from "wouter";

const locationTypes = ["mall", "airport", "hospital", "office", "event_venue", "private", "street"];

export default function ProviderLocations() {
  const { data: locations, isLoading } = useListParkingLocations();
  const createMutation = useCreateParkingLocation();
  const deleteMutation = useDeleteParkingLocation();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: "", address: "", city: "Bangalore", state: "Karnataka",
    locationType: "mall", pricePerHour: 60, totalSlots: 50,
    isCovered: false, hasEVCharging: false, hasVIP: false,
  });

  const set = (k: string, v?: any) => (e?: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [k]: v !== undefined ? v : e!.target.value }));

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    await createMutation.mutateAsync({ data: { ...form, pricePerHour: Number(form.pricePerHour), totalSlots: Number(form.totalSlots) } as any });
    queryClient.invalidateQueries({ queryKey: getListParkingLocationsQueryKey() });
    setOpen(false);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this location?")) return;
    await deleteMutation.mutateAsync({ id });
    queryClient.invalidateQueries({ queryKey: getListParkingLocationsQueryKey() });
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">My Locations</h1>
          <p className="text-muted-foreground text-sm mt-1">{locations?.length || 0} parking locations</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 text-sm">
              <Plus className="w-4 h-4 mr-2" />Add Location
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-card border-border max-w-lg max-h-[85vh] overflow-y-auto">
            <DialogHeader><DialogTitle>Add Parking Location</DialogTitle></DialogHeader>
            <form onSubmit={handleAdd} className="space-y-4">
              <div className="space-y-1.5">
                <Label>Location Name *</Label>
                <Input value={form.name} onChange={set("name")} placeholder="Phoenix Mall Parking" required className="bg-background border-input" />
              </div>
              <div className="space-y-1.5">
                <Label>Address *</Label>
                <Input value={form.address} onChange={set("address")} required className="bg-background border-input" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label>City</Label>
                  <Input value={form.city} onChange={set("city")} className="bg-background border-input" />
                </div>
                <div className="space-y-1.5">
                  <Label>State</Label>
                  <Input value={form.state} onChange={set("state")} className="bg-background border-input" />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label>Location Type</Label>
                <select value={form.locationType} onChange={set("locationType")} className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                  {locationTypes.map(t => <option key={t} value={t}>{t.replace("_", " ")}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label>Price per Hour (₹)</Label>
                  <Input type="number" value={form.pricePerHour} onChange={set("pricePerHour")} min={10} className="bg-background border-input" />
                </div>
                <div className="space-y-1.5">
                  <Label>Total Slots</Label>
                  <Input type="number" value={form.totalSlots} onChange={set("totalSlots")} min={1} className="bg-background border-input" />
                </div>
              </div>
              <div className="flex flex-wrap gap-4">
                {[
                  { key: "isCovered", label: "Covered" },
                  { key: "hasEVCharging", label: "EV Charging" },
                  { key: "hasVIP", label: "VIP Slots" },
                ].map(({ key, label }) => (
                  <label key={key} className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={(form as any)[key]} onChange={e => set(key, e.target.checked)()} className="rounded" />
                    <span className="text-sm">{label}</span>
                  </label>
                ))}
              </div>
              <Button type="submit" className="w-full bg-primary text-primary-foreground" disabled={createMutation.isPending}>
                {createMutation.isPending ? "Adding..." : "Add Location"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {isLoading ? (
        <div className="space-y-3">{Array(4).fill(0).map((_, i) => <Skeleton key={i} className="h-32 w-full" />)}</div>
      ) : (locations || []).length === 0 ? (
        <div className="text-center py-20 text-muted-foreground">
          <MapPin className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p>No locations yet</p>
        </div>
      ) : (
        <div className="space-y-4">
          {(locations || []).map(loc => (
            <Card key={loc.id} className="bg-card border-border">
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-11 h-11 rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-semibold truncate">{loc.name}</div>
                      <div className="text-xs text-muted-foreground">{loc.address}, {loc.city}</div>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <Badge className="text-xs border-0 bg-primary/20 text-primary capitalize">{loc.locationType?.replace("_", " ")}</Badge>
                        {loc.isCovered && <Badge className="text-xs border-0 bg-blue-500/20 text-blue-400">Covered</Badge>}
                        {loc.hasEVCharging && <Badge className="text-xs border-0 bg-emerald-500/20 text-emerald-400"><Zap className="w-2.5 h-2.5 mr-0.5" />EV</Badge>}
                        {loc.hasVIP && <Badge className="text-xs border-0 bg-amber-500/20 text-amber-400">VIP</Badge>}
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <div className="text-right">
                      <div className="font-bold text-primary">₹{loc.pricePerHour}/hr</div>
                      <div className="text-xs text-muted-foreground">{loc.availableSlots}/{loc.totalSlots} free</div>
                    </div>
                    <div className="flex gap-1.5">
                      <Link href={`/provider/locations/${loc.id}/slots`}>
                        <Button variant="outline" size="sm" className="h-7 text-xs border-border"><Car className="w-3 h-3 mr-1" />Slots</Button>
                      </Link>
                      <Button variant="ghost" size="sm" className="h-7 w-7 p-0 text-muted-foreground hover:text-destructive" onClick={() => handleDelete(loc.id)}>
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
