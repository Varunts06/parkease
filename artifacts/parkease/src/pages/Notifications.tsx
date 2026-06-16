import { useListNotifications, useMarkNotificationRead, getListNotificationsQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Bell, CheckCheck, CalendarCheck, CreditCard, Star, AlertCircle } from "lucide-react";

const typeIcons: Record<string, React.ElementType> = {
  booking: CalendarCheck,
  cancellation: AlertCircle,
  payment: CreditCard,
  membership: Star,
  general: Bell,
};

const typeColors: Record<string, string> = {
  booking: "text-green-400 bg-green-500/20",
  cancellation: "text-red-400 bg-red-500/20",
  payment: "text-blue-400 bg-blue-500/20",
  membership: "text-amber-400 bg-amber-500/20",
  general: "text-primary bg-primary/20",
};

export default function Notifications() {
  const { data: notifications, isLoading } = useListNotifications();
  const markRead = useMarkNotificationRead();
  const queryClient = useQueryClient();

  const handleMarkRead = async (id: number) => {
    await markRead.mutateAsync({ id });
    queryClient.invalidateQueries({ queryKey: getListNotificationsQueryKey() });
  };

  const unread = notifications?.filter(n => !n.isRead) || [];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Notifications</h1>
          <p className="text-muted-foreground text-sm mt-1">{unread.length} unread</p>
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-3">{Array(5).fill(0).map((_, i) => <Skeleton key={i} className="h-20 w-full" />)}</div>
      ) : (notifications || []).length === 0 ? (
        <div className="text-center py-20 text-muted-foreground">
          <Bell className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p>No notifications yet</p>
        </div>
      ) : (
        <div className="space-y-2">
          {(notifications || []).map(n => {
            const Icon = typeIcons[n.type ?? "general"] || Bell;
            const colors = typeColors[n.type ?? "general"] || typeColors.general;
            return (
              <Card key={n.id} className={`border-border transition-colors ${n.isRead ? "bg-card opacity-60" : "bg-card border-l-2 border-l-primary"}`}>
                <CardContent className="p-4 flex gap-4">
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${colors}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="font-medium text-sm">{n.title}</span>
                      {!n.isRead && <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />}
                    </div>
                    <p className="text-xs text-muted-foreground">{n.message}</p>
                    <p className="text-xs text-muted-foreground/60 mt-1">{new Date(n.createdAt).toLocaleString()}</p>
                  </div>
                  {!n.isRead && (
                    <Button variant="ghost" size="sm" className="text-xs text-muted-foreground h-7 shrink-0" onClick={() => handleMarkRead(n.id)}>
                      <CheckCheck className="w-3.5 h-3.5" />
                    </Button>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
