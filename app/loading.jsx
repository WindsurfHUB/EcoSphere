import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export default function Loading() {
  return (
    <div className="flex flex-col items-center p-4">
      {/* Header Skeleton */}
      <div className="flex flex-col items-center gap-4 mb-8 w-full">
        <div className="flex items-center gap-4">
            <Skeleton className="h-16 w-16 rounded-lg" />
            <div>
            <Skeleton className="h-10 w-64 mb-2" />
            <Skeleton className="h-4 w-80" />
            </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-2xl">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
        </div>
      </div>

      <div className="w-full max-w-4xl space-y-8">
        {/* Sensor Display Skeleton */}
        <Card>
          <CardHeader>
              <Skeleton className="h-8 w-48 mb-4" />
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-3">
            <Skeleton className="h-28 rounded-lg" />
            <Skeleton className="h-28 rounded-lg" />
            <Skeleton className="h-28 rounded-lg" />
          </CardContent>
        </Card>
        
        {/* Other cards skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
                <Skeleton className="h-48 w-full rounded-lg" />
            </div>
             <div className="lg:col-span-2">
                <Skeleton className="h-48 w-full rounded-lg" />
            </div>
        </div>
      </div>
    </div>
  );
}
