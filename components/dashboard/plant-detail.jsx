"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  Droplets,
  Sun,
  Thermometer,
  Wind,
  CheckCircle,
  Leaf,
  Sparkles,
  Brain,
  Heart,
} from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Badge } from "../ui/badge";

export function PlantDetail({ plant, onBack }) {
  const img = PlaceHolderImages.find((i) => i.id === plant?.imageId);
  const tempRange =
    Array.isArray(plant?.temp_range_celsius) &&
    plant.temp_range_celsius.length >= 2
      ? plant.temp_range_celsius
      : [0, 0];
  const humidityRange =
    Array.isArray(plant?.humidity_percent) && plant.humidity_percent.length >= 2
      ? plant.humidity_percent
      : [0, 0];
  const nutrients = Array.isArray(plant?.nutrients) ? plant.nutrients : [];
  return (
    <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300 sticky top-24">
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
          <div className="flex items-center gap-3">
            {img ? (
              <Image
                src={img.imageUrl}
                alt={plant.name}
                width={50}
                height={50}
                className="rounded-lg object-cover"
                data-ai-hint={img.imageHint}
              />
            ) : (
              <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center">
                <Leaf className="w-6 h-6 text-muted-foreground" />
              </div>
            )}
            <div>
              <CardTitle className="font-headline text-2xl tracking-tight">
                {plant.name}
              </CardTitle>
              <CardDescription>รายละเอียดและคู่มือการปลูก</CardDescription>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4 pt-6">
        <div className="space-y-3">
          <h4 className="font-semibold text-lg text-primary">
            สิ่งที่ต้องมีในการเติบโต
          </h4>
          <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
            <Sun className="w-6 h-6 text-amber-500 mt-1 flex-shrink-0" />
            <div>
              <h5 className="font-semibold">ความต้องการแสง</h5>
              <p className="text-muted-foreground text-sm">{plant.light}</p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
            <Droplets className="w-6 h-6 text-sky-500 mt-1 flex-shrink-0" />
            <div>
              <h5 className="font-semibold">ความต้องการน้ำ</h5>
              <p className="text-muted-foreground text-sm">
                {plant.water_needs}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
            <Thermometer className="w-6 h-6 text-red-500 mt-1 flex-shrink-0" />
            <div>
              <h5 className="font-semibold">ช่วงอุณหภูมิที่เหมาะสม</h5>
              <p className="text-muted-foreground text-sm">{`${tempRange[0]}°C - ${tempRange[1]}°C`}</p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
            <Wind className="w-6 h-6 text-cyan-500 mt-1 flex-shrink-0" />
            <div>
              <h5 className="font-semibold">ช่วงความชื้นที่เหมาะสม</h5>
              <p className="text-muted-foreground text-sm">{`${humidityRange[0]}% - ${humidityRange[1]}%`}</p>
            </div>
          </div>
        </div>

        <div className="space-y-3 pt-2">
          <h4 className="font-semibold text-lg text-primary">
            สารอาหารและเกร็ดความรู้
          </h4>
          <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
            <Heart className="w-6 h-6 text-pink-500 mt-1 flex-shrink-0" />
            <div>
              <h5 className="font-semibold">สารอาหารสำคัญ</h5>
              <div className="flex flex-wrap gap-2 mt-1">
                {nutrients.map((nutrient) => (
                  <Badge key={nutrient} variant="secondary">
                    {nutrient}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
            <Sparkles className="w-6 h-6 text-yellow-500 mt-1 flex-shrink-0" />
            <div>
              <h5 className="font-semibold">เคล็ดลับการปลูก</h5>
              <p className="text-muted-foreground text-sm">
                {plant.growingTip}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
            <Brain className="w-6 h-6 text-indigo-500 mt-1 flex-shrink-0" />
            <div>
              <h5 className="font-semibold">เกร็ดความรู้</h5>
              <p className="text-muted-foreground text-sm">{plant.funFact}</p>
            </div>
          </div>
        </div>

        <Button className="w-full mt-4">
          <CheckCircle className="mr-2 h-4 w-4" />
          เพิ่มไปยังฟาร์มของฉัน
        </Button>
      </CardContent>
    </Card>
  );
}
