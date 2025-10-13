"use client";

import { Button } from "@/components/ui/button";
import { Sun, CloudRain, ThermometerSnowflake } from "lucide-react";

const seasons = [
  { id: "hot", name: "หน้าร้อน", icon: Sun },
  { id: "rainy", name: "หน้าฝน", icon: CloudRain },
  { id: "cool", name: "หน้าหนาว", icon: ThermometerSnowflake },
];

export function SeasonSelector({ selectedSeason, onSeasonChange }) {
  return (
    <div>
      <p className="mb-2 text-sm font-medium text-muted-foreground text-center">
        เลือกฤดูกาลเพื่อกรองรายการพืช
      </p>
      <div className="grid grid-cols-3 gap-2">
        {seasons.map((season) => {
          const Icon = season.icon;
          return (
            <Button
              key={season.id}
              variant={selectedSeason === season.id ? "default" : "outline"}
              onClick={() => onSeasonChange(season.id)}
              className="flex flex-col h-auto py-2 sm:flex-row sm:h-10 sm:py-0"
            >
              <Icon className="w-5 h-5 mb-1 sm:mb-0 sm:mr-2" />
              <span className="text-xs sm:text-sm">{season.name}</span>
            </Button>
          );
        })}
      </div>
    </div>
  );
}
