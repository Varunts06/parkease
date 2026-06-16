import { useState } from "react";
import { useAuth } from "@/lib/auth";
import { useUpdateUser, getGetCurrentUserQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Settings, User, Mail, Phone, Shield } from "lucide-react";

export default function Profile() {
  const { user, login, token } = useAuth();
  const updateMutation = useUpdateUser();
  const queryClient = useQueryClient();
  const [form, setForm] = useState({ name: user?.name || "", phone: user?.phone || "" });
  const [saved, setSaved] = useState(false);

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    const updated = await updateMutation.mutateAsync({ id: user.id, data: form });
    login({ user: updated as any, token: token! });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
    queryClient.invalidateQueries({ queryKey: getGetCurrentUserQueryKey() });
  };

  const roleColor = user?.role === "admin" ? "bg-red-500/20 text-red-400 border-red-500/30"
    : user?.role === "provider" ? "bg-amber-500/20 text-amber-400 border-amber-500/30"
    : "bg-primary/20 text-primary border-primary/30";

  return (
    <div className="p-6 max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Profile Settings</h1>
        <p className="text-muted-foreground text-sm mt-1">Manage your account information</p>
      </div>

      {/* Avatar & Role */}
      <Card className="bg-card border-border">
        <CardContent className="p-6 flex items-center gap-5">
          <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center text-2xl font-bold text-primary">
            {user?.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <div className="text-lg font-semibold">{user?.name}</div>
            <div className="text-sm text-muted-foreground">{user?.email}</div>
            <div className="flex items-center gap-2 mt-2">
              <Badge className={`text-xs border ${roleColor}`}>{user?.role}</Badge>
              {user?.membershipStatus && (
                <Badge className="text-xs bg-amber-500/20 text-amber-400 border border-amber-500/30">{user.membershipStatus}</Badge>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Edit form */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2"><Settings className="w-4 h-4" />Account Details</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="space-y-1.5">
              <Label className="flex items-center gap-1.5"><User className="w-3.5 h-3.5" />Full Name</Label>
              <Input value={form.name} onChange={set("name")} required className="bg-background border-input" />
            </div>
            <div className="space-y-1.5">
              <Label className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5" />Email</Label>
              <Input value={user?.email} disabled className="bg-muted border-input opacity-60" />
            </div>
            <div className="space-y-1.5">
              <Label className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5" />Phone</Label>
              <Input value={form.phone} onChange={set("phone")} placeholder="+91-9876543210" className="bg-background border-input" />
            </div>
            <Button type="submit" className="bg-primary text-primary-foreground hover:bg-primary/90" disabled={updateMutation.isPending}>
              {updateMutation.isPending ? "Saving..." : saved ? "Saved!" : "Save Changes"}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Stats */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2"><Shield className="w-4 h-4" />Account Info</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Loyalty Points</span>
            <span className="font-medium text-amber-400">{user?.loyaltyPoints || 0}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Membership</span>
            <span className="font-medium">{user?.membershipStatus || "None"}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Member Since</span>
            <span className="font-medium">{user ? new Date(user.createdAt).toLocaleDateString() : "—"}</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
