"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  Droplets,
  Info,
  Sun,
  Leaf,
  Clock,
  Calendar,
  AlertTriangle,
} from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { Separator } from "../ui/separator";
import { cn } from "@/lib/utils";

const statusVariantMap = {
  healthy: "default",
  "needs-water": "destructive",
  "needs-light": "secondary",
  watering: "outline",
  dehydrated: "destructive",
  overwatered: "destructive",
  "needs-care": "destructive",
};

const statusTextMap = {
  healthy: "สมบูรณ์",
  "needs-water": "ต้องการน้ำ",
  "needs-light": "ต้องการแสง",
  watering: "กำลังรดน้ำ",
  dehydrated: "ขาดน้ำ",
  overwatered: "น้ำมากไป",
  "needs-care": "ต้องการดูแล",
};

const logIconMap = {
  water: Droplets,
  alert: AlertTriangle,
  info: Info,
  fertilize: Leaf,
  harvest: Leaf,
};

const logColorMap = {
  water: "text-blue-500",
  alert: "text-destructive",
  info: "text-gray-500",
  fertilize: "text-green-600",
  harvest: "text-primary",
};

export function PlantStatusDetail({ plant, logs, onBack }) {
  const img = PlaceHolderImages.find((i) => i.id === plant.imageId);
  const growthPercentage = Math.max(0, ((45 - plant.daysToHarvest) / 45) * 100);

  return (
    <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
      <CardHeader className="border-b pb-4">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={onBack}
            className="h-8 w-8 flex-shrink-0"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <CardTitle className="font-headline text-2xl tracking-tight">
              {plant.name}
            </CardTitle>
            <CardDescription>สถานะปัจจุบันและประวัติการดูแล</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
        {/* Left Column - Image and Status */}
        <div className="flex flex-col items-center text-center">
          {img && (
            <Image
              src={img.imageUrl}
              alt={plant.name}
              width={200}
              height={200}
              className="rounded-lg object-cover mb-4 shadow-md"
              data-ai-hint={img.imageHint}
            />
          )}
          <Badge
            variant={statusVariantMap[plant.status]}
            className="text-lg px-4 py-1 shadow-sm"
          >
            {statusTextMap[plant.status]}
          </Badge>
          <div className="flex gap-4 mt-4 text-muted-foreground">
            <div className="flex items-center gap-2" title="ความต้องการน้ำ">
              <Droplets className="w-5 h-5 text-sky-500" />
              <span>ปานกลาง</span>
            </div>
            <div className="flex items-center gap-2" title="ความต้องการแสง">
              <Sun className="w-5 h-5 text-amber-500" />
              <span>สูง</span>
            </div>
          </div>
        </div>

        {/* Right Column - Details and Logs */}
        <div className="space-y-6">
          <div>
            <h4 className="font-semibold text-lg text-primary mb-2">
              ความคืบหน้าการเติบโต
            </h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Calendar className="w-4 h-4" /> วันที่จะเก็บเกี่ยว
                </span>
                <span className="font-bold text-lg">
                  {plant.daysToHarvest} วัน
                </span>
              </div>
              <Progress value={growthPercentage} className="h-3" />
            </div>
          </div>

          <Separator />

          <div>
            <h4 className="font-semibold text-lg text-primary mb-3">
              บันทึกการดูแลล่าสุด
            </h4>
            <div className="space-y-3 max-h-48 overflow-y-auto pr-2">
              {logs.map((log) => {
                const Icon = logIconMap[log.type];
                return (
                  <div key={log.id} className="flex items-start gap-3 text-sm">
                    <Icon
                      className={cn(
                        "w-5 h-5 mt-0.5 flex-shrink-0",
                        logColorMap[log.type]
                      )}
                    />
                    <div className="flex-grow">
                      <p className="font-medium text-foreground">
                        {log.message}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {log.date}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full" variant="outline">
          <Clock className="mr-2 h-4 w-4" /> ดูประวัติทั้งหมด
        </Button>
      </CardFooter>
    </Card>
  );
}
