import { useGetLoyaltyPoints } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Trophy, Star, Gift, Target } from "lucide-react";

export default function Loyalty() {
  const { data: loyalty, isLoading } = useGetLoyaltyPoints();

  const milestones = [
    { bookings: 10, reward: "Priority booking access" },
    { bookings: 25, reward: "1 free parking hour" },
    { bookings: 50, reward: "2 free parking hours" },
    { bookings: 100, reward: "5 free parking hours + Gold status" },
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Loyalty Rewards</h1>
        <p className="text-muted-foreground text-sm mt-1">Earn points on every booking</p>
      </div>

      {isLoading ? (
        <Skeleton className="h-40 w-full" />
      ) : (
        <Card className="bg-gradient-to-br from-amber-500/20 to-amber-500/5 border-amber-500/30">
          <CardContent className="p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/30 flex items-center justify-center">
                <Trophy className="w-7 h-7 text-amber-400" />
              </div>
              <div>
                <div className="text-4xl font-bold text-amber-400">{loyalty?.points || 0}</div>
                <div className="text-sm text-muted-foreground">Loyalty Points</div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-amber-500/20">
              <div className="text-center">
                <div className="text-xl font-bold">{loyalty?.totalBookings || 0}</div>
                <div className="text-xs text-muted-foreground">Total Bookings</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold">{loyalty?.freeHoursEarned || 0}</div>
                <div className="text-xs text-muted-foreground">Free Hours Earned</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold">{loyalty?.nextMilestone || 100}</div>
                <div className="text-xs text-muted-foreground">Next Milestone</div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Progress */}
      {loyalty && (
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2"><Target className="w-4 h-4 text-primary" />Progress</CardTitle>
          </CardHeader>
          <CardContent className="space-y-1.5">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-muted-foreground">{loyalty.totalBookings} bookings</span>
              <span className="text-muted-foreground">Goal: {loyalty.nextMilestone}</span>
            </div>
            <div className="w-full bg-muted rounded-full h-3">
              <div className="bg-gradient-to-r from-amber-400 to-amber-500 h-3 rounded-full transition-all" style={{ width: `${Math.min(100, (loyalty.totalBookings / (loyalty.nextMilestone ?? 100)) * 100)}%` }} />
            </div>
            <p className="text-xs text-muted-foreground text-right">{(loyalty.nextMilestone ?? 100) - loyalty.totalBookings} more bookings to next reward</p>
          </CardContent>
        </Card>
      )}

      {/* Milestones */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2"><Gift className="w-4 h-4 text-primary" />Reward Milestones</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {milestones.map(({ bookings, reward }) => {
            const achieved = (loyalty?.totalBookings || 0) >= bookings;
            return (
              <div key={bookings} className={`flex items-center gap-4 p-3 rounded-lg border transition-colors ${achieved ? "border-amber-500/30 bg-amber-500/5" : "border-border"}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shrink-0 ${achieved ? "bg-amber-500/30 text-amber-400" : "bg-muted text-muted-foreground"}`}>
                  {bookings}
                </div>
                <div className="flex-1">
                  <div className={`text-sm font-medium ${achieved ? "text-amber-400" : ""}`}>{reward}</div>
                  <div className="text-xs text-muted-foreground">{bookings} bookings required</div>
                </div>
                {achieved && <Star className="w-4 h-4 text-amber-400 fill-amber-400 shrink-0" />}
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
