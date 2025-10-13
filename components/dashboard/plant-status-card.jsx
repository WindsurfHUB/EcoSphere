"use client";

import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Droplets, Sun, Thermometer } from "lucide-react";
import { cn } from "@/lib/utils";

const statusMap = {
  healthy: {
    text: "Feeling Good!",
    potFace: ":D",
    bgColor: "bg-green-100 dark:bg-green-900/50",
    textColor: "text-green-800 dark:text-green-200",
  },
  "needs-water": {
    text: "I'm thirsty!",
    potFace: ":(",
    bgColor: "bg-yellow-100 dark:bg-yellow-900/50",
    textColor: "text-yellow-800 dark:text-yellow-200",
  },
  dehydrated: {
    text: "I'M BURNING HELP",
    potFace: "x.x",
    bgColor: "bg-red-100 dark:bg-red-900/50",
    textColor: "text-red-800 dark:text-red-200",
  },
  watering: {
    text: "Ah, refreshing!",
    potFace: ":D",
    bgColor: "bg-blue-100 dark:bg-blue-900/50",
    textColor: "text-blue-800 dark:text-blue-200",
  },
  "needs-light": {
    text: "Needs some sun!",
    potFace: ":/",
    bgColor: "bg-indigo-100 dark:bg-indigo-900/50",
    textColor: "text-indigo-800 dark:text-indigo-200",
  },
};

const PlantNeedIndicator = ({ Icon, active, color, label }) => (
  <div
    className={cn(
      "flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-300",
      active ? color : "bg-muted/50 border-muted"
    )}
    title={label}
  >
    <Icon
      className={cn("w-5 h-5", active ? "text-white" : "text-muted-foreground")}
    />
  </div>
);

export function PlantStatusCard({ plant }) {
  const img = PlaceHolderImages.find((i) => i.id === plant.imageId);
  const status = statusMap[plant.status] || statusMap.healthy;

  return (
    <div
      className={`p-4 rounded-2xl shadow-md transition-all duration-300 ${status.bgColor}`}
    >
      <h3 className="text-xl font-bold text-center text-primary mb-2">
        {plant.name}
      </h3>
      <div className="flex items-center justify-center gap-4">
        {/* Plant Image and Pot */}
        <div className="relative w-40 h-48">
          {/* Plant Image */}
          {img && (
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 w-32 h-32">
              <Image
                src={img.imageUrl}
                alt={plant.name}
                width={128}
                height={128}
                className="object-contain drop-shadow-lg"
                data-ai-hint={img.imageHint}
              />
            </div>
          )}
          {/* Pot */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-28 h-20 bg-[#a0522d] rounded-t-xl flex items-center justify-center">
            <div className="w-32 h-4 bg-[#8b4513] absolute top-0 rounded-t-lg"></div>
            <span className="text-2xl font-bold text-white mt-2">
              {status.potFace}
            </span>
          </div>
        </div>

        {/* Status Indicators */}
        <div className="flex flex-col gap-3">
          <PlantNeedIndicator
            Icon={Droplets}
            active={plant.status === "watering" || plant.status === "healthy"}
            color="bg-sky-500 border-sky-400"
            label="Water"
          />
          <PlantNeedIndicator
            Icon={Sun}
            active={plant.status === "healthy"}
            color="bg-amber-400 border-amber-300"
            label="Sunlight"
          />
          <PlantNeedIndicator
            Icon={Thermometer}
            active={plant.status !== "dehydrated"}
            color="bg-green-500 border-green-400"
            label="Temperature"
          />
        </div>
      </div>

      <div
        className={`mt-2 text-center font-semibold text-lg ${status.textColor}`}
      >
        <p className="text-xs text-muted-foreground">Current status:</p>
        <p>{status.text}</p>
      </div>
    </div>
  );
}
