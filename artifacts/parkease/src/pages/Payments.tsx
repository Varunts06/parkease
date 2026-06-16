import { useListPayments } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { CreditCard, Smartphone, Banknote } from "lucide-react";

const methodIcons: Record<string, React.ElementType> = { upi: Smartphone, card: CreditCard, cash: Banknote };
const methodColors: Record<string, string> = {
  upi: "bg-purple-500/20 text-purple-400",
  card: "bg-blue-500/20 text-blue-400",
  cash: "bg-green-500/20 text-green-400",
};
const statusColors: Record<string, string> = {
  success: "bg-green-500/20 text-green-400 border-green-500/30",
  pending: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  failed: "bg-red-500/20 text-red-400 border-red-500/30",
  refunded: "bg-blue-500/20 text-blue-400 border-blue-500/30",
};

export default function Payments() {
  const { data: payments, isLoading } = useListPayments();
  const total = payments?.filter(p => p.status === "success").reduce((s, p) => s + p.amount, 0) || 0;

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Payment History</h1>
        <p className="text-muted-foreground text-sm mt-1">Total spent: <span className="text-primary font-semibold">₹{total.toFixed(2)}</span></p>
      </div>

      {isLoading ? (
        <div className="space-y-3">{Array(5).fill(0).map((_, i) => <Skeleton key={i} className="h-20 w-full" />)}</div>
      ) : (payments || []).length === 0 ? (
        <div className="text-center py-20 text-muted-foreground">
          <CreditCard className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p>No payment history</p>
        </div>
      ) : (
        <div className="space-y-3">
          {(payments || []).map(p => {
            const Icon = methodIcons[p.paymentMethod] || CreditCard;
            return (
              <Card key={p.id} className="bg-card border-border">
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${methodColors[p.paymentMethod] || "bg-muted"}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium capitalize">{p.paymentMethod.toUpperCase()}</span>
                        <Badge className={`text-xs border ${statusColors[p.status] || "bg-muted"}`}>{p.status}</Badge>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Booking #{p.bookingId} · {new Date(p.createdAt).toLocaleDateString()}
                        {p.transactionId && ` · ${p.transactionId}`}
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="font-bold text-primary">₹{p.amount}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
