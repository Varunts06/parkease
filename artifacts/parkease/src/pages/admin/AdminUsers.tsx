import { useState } from "react";
import { useListUsers, useUpdateUser, getListUsersQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Users, Search, Shield, User, Ban } from "lucide-react";

const roleColors: Record<string, string> = {
  admin: "bg-red-500/20 text-red-400 border-red-500/30",
  provider: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  user: "bg-primary/20 text-primary border-primary/30",
};

export default function AdminUsers() {
  const { data: users, isLoading } = useListUsers();
  const updateMutation = useUpdateUser();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");

  const filtered = (users || []).filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  const handleToggleStatus = async (id: number, active: boolean) => {
    await updateMutation.mutateAsync({ id, data: { isActive: !active } as any });
    queryClient.invalidateQueries({ queryKey: getListUsersQueryKey() });
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">User Management</h1>
        <p className="text-muted-foreground text-sm mt-1">{users?.length || 0} registered users</p>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input placeholder="Search users..." className="pl-10 bg-card border-border" value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      <Card className="bg-card border-border">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">All Users ({filtered.length})</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="p-4 space-y-3">{Array(6).fill(0).map((_, i) => <Skeleton key={i} className="h-16 w-full" />)}</div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <Users className="w-10 h-10 mx-auto mb-3 opacity-30" />
              <p className="text-sm">No users found</p>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {filtered.map(u => (
                <div key={u.id} className="flex items-center gap-4 px-5 py-4 hover:bg-muted/20 transition-colors">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                    <span className="text-sm font-semibold text-primary">{u.name.charAt(0).toUpperCase()}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-medium text-sm">{u.name}</span>
                      <Badge className={`text-xs border ${roleColors[u.role] || "bg-muted"}`}>{u.role}</Badge>
                      {!(u as any).isActive && <Badge className="text-xs border bg-muted text-muted-foreground">Inactive</Badge>}
                    </div>
                    <div className="text-xs text-muted-foreground">{u.email} · {u.phone || "No phone"} · {u.loyaltyPoints || 0} pts</div>
                  </div>
                  <div className="text-xs text-muted-foreground shrink-0">{new Date(u.createdAt).toLocaleDateString()}</div>
                  <Button variant="ghost" size="sm" className="h-7 w-7 p-0 text-muted-foreground hover:text-foreground shrink-0"
                    onClick={() => handleToggleStatus(u.id, (u as any).isActive !== false)}>
                    {(u as any).isActive === false ? <Shield className="w-3.5 h-3.5" /> : <Ban className="w-3.5 h-3.5" />}
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
