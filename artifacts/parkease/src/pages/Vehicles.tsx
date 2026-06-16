import { useState } from "react";
import { useListVehicles, useCreateVehicle, useDeleteVehicle, getListVehiclesQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Car, Plus, Trash2 } from "lucide-react";

const vehicleTypes = ["bike", "car", "ev", "vip", "handicapped"];
const typeColors: Record<string, string> = {
  bike: "bg-blue-500/20 text-blue-400",
  car: "bg-green-500/20 text-green-400",
  ev: "bg-emerald-500/20 text-emerald-400",
  vip: "bg-amber-500/20 text-amber-400",
  handicapped: "bg-purple-500/20 text-purple-400",
};

export default function Vehicles() {
  const { data: vehicles, isLoading } = useListVehicles();
  const createMutation = useCreateVehicle();
  const deleteMutation = useDeleteVehicle();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ vehicleNumber: "", vehicleType: "car", make: "", model: "" });

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    await createMutation.mutateAsync({ data: { vehicleNumber: form.vehicleNumber, vehicleType: form.vehicleType as any, make: form.make || null, model: form.model || null } });
    queryClient.invalidateQueries({ queryKey: getListVehiclesQueryKey() });
    setOpen(false);
    setForm({ vehicleNumber: "", vehicleType: "car", make: "", model: "" });
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Remove this vehicle?")) return;
    await deleteMutation.mutateAsync({ id });
    queryClient.invalidateQueries({ queryKey: getListVehiclesQueryKey() });
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">My Vehicles</h1>
          <p className="text-muted-foreground text-sm mt-1">Manage your registered vehicles</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 text-sm">
              <Plus className="w-4 h-4 mr-2" />Add Vehicle
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-card border-border">
            <DialogHeader>
              <DialogTitle>Add New Vehicle</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleAdd} className="space-y-4">
              <div className="space-y-1.5">
                <Label>Vehicle Number *</Label>
                <Input value={form.vehicleNumber} onChange={set("vehicleNumber")} placeholder="KA-01-AB-1234" required className="bg-background border-input" />
              </div>
              <div className="space-y-1.5">
                <Label>Vehicle Type *</Label>
                <select value={form.vehicleType} onChange={set("vehicleType")} className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring capitalize">
                  {vehicleTypes.map(t => <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label>Make</Label>
                  <Input value={form.make} onChange={set("make")} placeholder="Maruti" className="bg-background border-input" />
                </div>
                <div className="space-y-1.5">
                  <Label>Model</Label>
                  <Input value={form.model} onChange={set("model")} placeholder="Swift" className="bg-background border-input" />
                </div>
              </div>
              <Button type="submit" className="w-full bg-primary text-primary-foreground" disabled={createMutation.isPending}>
                {createMutation.isPending ? "Adding..." : "Add Vehicle"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {isLoading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{Array(3).fill(0).map((_, i) => <Skeleton key={i} className="h-36 w-full" />)}</div>
      ) : (vehicles || []).length === 0 ? (
        <div className="text-center py-20 text-muted-foreground">
          <Car className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p>No vehicles added yet</p>
          <Button variant="outline" className="mt-4 border-border" onClick={() => setOpen(true)}>Add Your First Vehicle</Button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {(vehicles || []).map(v => (
            <Card key={v.id} className="bg-card border-border">
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div className="w-11 h-11 rounded-xl bg-primary/20 flex items-center justify-center">
                    <Car className="w-5 h-5 text-primary" />
                  </div>
                  <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-destructive h-7 w-7 p-0" onClick={() => handleDelete(v.id)}>
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                </div>
                <div className="mt-3">
                  <div className="font-mono font-bold text-base">{v.vehicleNumber}</div>
                  <div className="text-sm text-muted-foreground mt-0.5">{v.make} {v.model}</div>
                  <Badge className={`mt-2 text-xs border-0 ${typeColors[v.vehicleType] || "bg-muted"} capitalize`}>{v.vehicleType}</Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
