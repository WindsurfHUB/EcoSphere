import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Trophy } from "lucide-react";

export function HighlightedPlantCard({ recommendation }) {
  return (
    <Card className="bg-gradient-to-br from-primary/10 to-background border-primary/50 shadow-lg">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="font-headline text-2xl tracking-tight flex items-center gap-2 text-primary">
            <Trophy className="text-amber-500" />
            ตัวเลือกที่ดีที่สุด
          </CardTitle>
          <div className="text-3xl font-bold text-primary">
            {recommendation.suitabilityScore}%
          </div>
        </div>
        <CardDescription>
          พืชที่ AI แนะนำว่าเหมาะสมที่สุดสำหรับตอนนี้
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="text-center bg-background/50 rounded-lg p-4">
          <h3 className="text-3xl font-bold text-foreground">
            {recommendation.plantName}
          </h3>
        </div>
        <Progress
          value={recommendation.suitabilityScore}
          className="h-3"
          indicatorClassName="bg-gradient-to-r from-amber-400 to-primary"
        />
        <p className="text-muted-foreground text-center pt-2">
          {recommendation.reasoning}
        </p>
      </CardContent>
    </Card>
  );
}
