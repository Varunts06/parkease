import { useListMembershipPlans, useListMemberships, useCreateMembership, getListMembershipsQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Star, CheckCircle, Crown } from "lucide-react";

export default function Memberships() {
  const { data: plans, isLoading: pLoading } = useListMembershipPlans();
  const { data: memberships, isLoading: mLoading } = useListMemberships();
  const createMutation = useCreateMembership();
  const queryClient = useQueryClient();

  const activeMembership = memberships?.find(m => m.status === "active");

  const handlePurchase = async (planId: number) => {
    if (!confirm("Purchase this membership plan?")) return;
    await createMutation.mutateAsync({ data: { planId } });
    queryClient.invalidateQueries({ queryKey: getListMembershipsQueryKey() });
  };

  const planColors = ["border-border", "border-blue-500/30", "border-primary/50", "border-amber-500/50"];
  const planGradients = ["", "from-blue-500/10", "from-primary/10", "from-amber-500/10"];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Membership Plans</h1>
        <p className="text-muted-foreground text-sm mt-1">Save more with a membership plan</p>
      </div>

      {activeMembership && (
        <Card className="bg-gradient-to-r from-primary/20 to-primary/5 border-primary/40">
          <CardContent className="p-5 flex items-center gap-4">
            <Crown className="w-8 h-8 text-primary shrink-0" />
            <div>
              <div className="font-semibold">Active: {activeMembership.planName}</div>
              <div className="text-sm text-muted-foreground">
                Valid until {new Date(activeMembership.endDate).toLocaleDateString()}
              </div>
            </div>
            <Badge className="ml-auto bg-green-500/20 text-green-400 border border-green-500/30">Active</Badge>
          </CardContent>
        </Card>
      )}

      {pLoading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{Array(4).fill(0).map((_, i) => <Skeleton key={i} className="h-56 w-full" />)}</div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {(plans || []).map((plan, idx) => (
            <Card key={plan.id} className={`bg-gradient-to-b ${planGradients[idx] || ""} to-card border ${planColors[idx]} relative overflow-hidden`}>
              {idx === 3 && (
                <div className="absolute top-3 right-3">
                  <Badge className="bg-amber-500/20 text-amber-400 border border-amber-500/30 text-xs">Best Value</Badge>
                </div>
              )}
              <CardHeader className="pb-3">
                <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center mb-3">
                  <Star className="w-5 h-5 text-primary" />
                </div>
                <CardTitle className="text-lg">{plan.name}</CardTitle>
                <div className="text-3xl font-bold mt-1">₹{plan.price}<span className="text-sm font-normal text-muted-foreground">/{plan.durationDays <= 1 ? "day" : plan.durationDays <= 7 ? "week" : plan.durationDays <= 30 ? "month" : "year"}</span></div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-xs text-muted-foreground leading-relaxed">{plan.description}</p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle className="w-3.5 h-3.5 text-green-400 shrink-0" />
                    <span>{plan.discountPercent}% discount on all bookings</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle className="w-3.5 h-3.5 text-green-400 shrink-0" />
                    <span>Valid for {plan.durationDays} day{plan.durationDays > 1 ? "s" : ""}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle className="w-3.5 h-3.5 text-green-400 shrink-0" />
                    <span>Priority slot access</span>
                  </div>
                </div>
                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 text-sm" disabled={createMutation.isPending} onClick={() => handlePurchase(plan.id)}>
                  {activeMembership?.planId === plan.id ? "Current Plan" : "Get Started"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Membership history */}
      {!mLoading && memberships && memberships.length > 0 && (
        <div>
          <h2 className="text-base font-semibold mb-3">Membership History</h2>
          <div className="space-y-2">
            {memberships.map(m => (
              <div key={m.id} className="flex items-center gap-3 p-3 rounded-lg border border-border bg-card text-sm">
                <Crown className="w-4 h-4 text-muted-foreground shrink-0" />
                <span className="font-medium">{m.planName}</span>
                <span className="text-muted-foreground text-xs">{new Date(m.startDate).toLocaleDateString()} – {new Date(m.endDate).toLocaleDateString()}</span>
                <Badge className={`ml-auto text-xs border ${m.status === "active" ? "bg-green-500/20 text-green-400 border-green-500/30" : "bg-muted text-muted-foreground"}`}>{m.status}</Badge>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
