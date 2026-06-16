import { useListFavorites, useRemoveFavorite, getListFavoritesQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Heart, MapPin, Star, Car, Trash2 } from "lucide-react";
import { Link } from "wouter";

export default function Favorites() {
  const { data: favorites, isLoading } = useListFavorites();
  const removeMutation = useRemoveFavorite();
  const queryClient = useQueryClient();

  const handleRemove = async (locationId: number) => {
    await removeMutation.mutateAsync({ locationId });
    queryClient.invalidateQueries({ queryKey: getListFavoritesQueryKey() });
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Favorite Locations</h1>
        <p className="text-muted-foreground text-sm mt-1">{favorites?.length || 0} saved locations</p>
      </div>

      {isLoading ? (
        <div className="grid sm:grid-cols-2 gap-4">{Array(4).fill(0).map((_, i) => <Skeleton key={i} className="h-40 w-full" />)}</div>
      ) : (favorites || []).length === 0 ? (
        <div className="text-center py-20 text-muted-foreground">
          <Heart className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p>No favorite locations yet</p>
          <Link href="/search"><Button variant="outline" className="mt-4 border-border">Browse Parking</Button></Link>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {(favorites || []).filter(Boolean).map((loc: any) => (
            <Card key={loc.id} className="bg-card border-border hover:border-primary/30 transition-colors">
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
                    <Car className="w-5 h-5 text-primary" />
                  </div>
                  <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-destructive h-8 w-8 p-0" onClick={() => handleRemove(loc.id)}>
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                </div>
                <div className="font-semibold mb-1">{loc.name}</div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground mb-3">
                  <MapPin className="w-3 h-3" />{loc.address}
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-primary">₹{loc.pricePerHour}/hr</span>
                    <Badge className={`text-xs border-0 ${loc.availableSlots > 0 ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"}`}>
                      {loc.availableSlots > 0 ? `${loc.availableSlots} free` : "Full"}
                    </Badge>
                  </div>
                  {loc.rating && (
                    <div className="flex items-center gap-1 text-xs">
                      <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                      {loc.rating}
                    </div>
                  )}
                </div>
                <Link href={`/locations/${loc.id}`}>
                  <Button className="w-full mt-3 bg-primary text-primary-foreground hover:bg-primary/90 text-sm h-8">Book Now</Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
