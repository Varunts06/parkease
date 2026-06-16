import { useState } from "react";
import { useRoute, useLocation } from "wouter";
import { useListParkingSlots, useCreateParkingSlot, useGetParkingLocation, getListParkingSlotsQueryKey } from "@workspace/api-client-react";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ArrowLeft, Plus, Car } from "lucide-react";

const vehicleTypes = ["bike", "car", "ev", "vip", "handicapped"];
const slotStatusColors: Record<string, string> = {
  available: "bg-green-500/20 text-green-400",
  occupied: "bg-red-500/20 text-red-400",
  reserved: "bg-yellow-500/20 text-yellow-400",
  maintenance: "bg-gray-500/20 text-gray-400",
};

export default function ProviderSlots() {
  const [, params] = useRoute("/provider/locations/:id/slots");
  const [, navigate] = useLocation();
  const locationId = parseInt(params?.id || "0");
  const queryClient = useQueryClient();

  const { data: location } = useGetParkingLocation(locationId);
  const { data: slots, isLoading } = useListParkingSlots(locationId);
  const createMutation = useCreateParkingSlot();
  const { token } = useAuth();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ slotNumber: "", vehicleType: "car", pricePerHour: 60 });

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    await createMutation.mutateAsync({ id: locationId, data: { slotNumber: form.slotNumber, vehicleType: form.vehicleType as any, pricePerHour: Number(form.pricePerHour) } });
    queryClient.invalidateQueries({ queryKey: getListParkingSlotsQueryKey(locationId) });
    setOpen(false);
  };

  const toggleStatus = async (id: number, current: string) => {
    const next = current === "available" ? "maintenance" : "available";
    await apiFetch(`/parking/${locationId}/slots/${id}`, { method: "PATCH", token, body: JSON.stringify({ status: next }) });
    queryClient.invalidateQueries({ queryKey: getListParkingSlotsQueryKey(locationId) });
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" onClick={() => navigate("/provider/locations")} className="p-1.5">
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div>
          <h1 className="text-xl font-bold">Slots: {location?.name || `Location #${locationId}`}</h1>
          <p className="text-muted-foreground text-sm">{slots?.length || 0} total slots</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="ml-auto bg-primary text-primary-foreground hover:bg-primary/90 text-sm">
              <Plus className="w-4 h-4 mr-2" />Add Slot
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-card border-border">
            <DialogHeader><DialogTitle>Add Parking Slot</DialogTitle></DialogHeader>
            <form onSubmit={handleAdd} className="space-y-4">
              <div className="space-y-1.5">
                <Label>Slot Number *</Label>
                <Input value={form.slotNumber} onChange={set("slotNumber")} placeholder="A-01" required className="bg-background border-input" />
              </div>
              <div className="space-y-1.5">
                <Label>Vehicle Type</Label>
                <select value={form.vehicleType} onChange={set("vehicleType")} className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                  {vehicleTypes.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div className="space-y-1.5">
                <Label>Price per Hour (₹)</Label>
                <Input type="number" value={form.pricePerHour} onChange={set("pricePerHour")} min={10} className="bg-background border-input" />
              </div>
              <Button type="submit" className="w-full bg-primary text-primary-foreground" disabled={createMutation.isPending}>
                {createMutation.isPending ? "Adding..." : "Add Slot"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3">{Array(12).fill(0).map((_, i) => <Skeleton key={i} className="h-24" />)}</div>
      ) : (slots || []).length === 0 ? (
        <div className="text-center py-20 text-muted-foreground">
          <Car className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p>No slots yet</p>
        </div>
      ) : (
        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3">
          {(slots || []).map(slot => (
            <button key={slot.id} onClick={() => ["available", "maintenance"].includes(slot.status) && toggleStatus(slot.id, slot.status)}
              className={`p-3 rounded-lg border text-center transition-all ${slot.status === "available" ? "bg-green-500/10 border-green-500/30 hover:border-green-500" : slot.status === "occupied" ? "bg-red-500/10 border-red-500/30 cursor-default" : slot.status === "maintenance" ? "bg-gray-500/10 border-gray-500/30 hover:border-gray-400" : "bg-yellow-500/10 border-yellow-500/30 cursor-default"}`}>
              <div className="text-xs font-bold mb-1">{slot.slotNumber}</div>
              <div className="text-xs capitalize text-muted-foreground">{slot.vehicleType}</div>
              <Badge className={`text-[9px] mt-1 border-0 px-1 ${slotStatusColors[slot.status] || "bg-muted"}`}>{slot.status}</Badge>
            </button>
          ))}
        </div>
      )}

      <p className="text-xs text-muted-foreground">Click available/maintenance slots to toggle status</p>
    </div>
  );
}
