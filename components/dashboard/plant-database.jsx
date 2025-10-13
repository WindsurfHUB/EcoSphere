"use client";

import Image from "next/image";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Book,
  Droplets,
  Sun,
  Thermometer,
  Wind,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import { AddPlantDialog } from "./add-plant-dialog";
// const DEFAULT_IMAGE = "https://picsum.photos/seed/plant-generic/200/150";

const lightLevelIcons = {
  สูง: Sun,
  "ปานกลาง-สูง": Sun,
  ปานกลาง: Sun,
};

const waterNeedsIcons = {
  สูง: Droplets,
  ปานกลาง: Droplets,
  ต่ำ: Droplets,
};

export function PlantDatabase({ plants = [], onPlantSelect }) {
  // Show image URLs when `?showImageUrls=1` is present in the URL (helpful for debugging deploys)
  const showImageUrls =
    typeof window !== "undefined" &&
    new URLSearchParams(window.location.search).get("showImageUrls") === "1";

  return (
    <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="font-headline text-2xl tracking-tight flex items-center gap-2">
            <Book className="text-primary" />
            ฐานข้อมูลพืช
          </CardTitle>
          <AddPlantDialog onPlantAdded={() => window.location.reload()} />
        </div>
        <CardDescription>คลิกที่การ์ดเพื่อดูข้อมูลเพิ่มเติม</CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {plants.map((plant, index) => {
          let imageUrl = plant.image_url;
          // If the imageUrl is a Google search redirect (contains the real URL in the q= param), unwrap it
          try {
            const parsed = new URL(imageUrl);
            if (
              parsed.hostname === "www.google.com" &&
              parsed.pathname === "/search"
            ) {
              const q = parsed.searchParams.get("q");
              if (q) imageUrl = q;
            }
          } catch (e) {
            // ignore invalid URL and keep imageUrl as-is
          }
          // Hosts allowed for Next/Image optimization (keep in sync with next.config.js)
          const NEXT_IMAGE_HOSTS = new Set([
            "placehold.co",
            "images.unsplash.com",
            "picsum.photos",
            "f.ptcdn.info",
            "lh3.googleusercontent.com",
            "thethaiger.com",
            "www.chiataigroup.com",
            "morkeaw.net",
            "img.kapook.com",
            "i.etsystatic.com",
            "scontent-bkk1-2.xx.fbcdn.net",
          ]);
          const LightIcon = lightLevelIcons[plant?.light] || Sun;
          const WaterIcon = waterNeedsIcons[plant?.water_needs] || Droplets;
          const tempRange =
            Array.isArray(plant?.temp_range_celsius) &&
            plant.temp_range_celsius.length >= 2
              ? plant.temp_range_celsius
              : [0, 0];
          const humidityRange =
            Array.isArray(plant?.humidity_percent) &&
            plant.humidity_percent.length >= 2
              ? plant.humidity_percent
              : [0, 0];
          return (
            <Card
              key={index}
              className="overflow-hidden flex flex-col hover:bg-muted/50 transition-all duration-300 hover:shadow-md hover:-translate-y-1 cursor-pointer"
              onClick={() => onPlantSelect(plant)}
            >
              {imageUrl ? (
                <div className="relative w-full h-32">
                  {(() => {
                    try {
                      const parsed = new URL(imageUrl);
                      const host = parsed.hostname;
                      if (NEXT_IMAGE_HOSTS.has(host)) {
                        return (
                          <>
                            <Image
                              src={imageUrl}
                              alt={plant.name || "Plant image"}
                              fill
                              className="object-cover"
                              priority={index < 6}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                          </>
                        );
                      }
                    } catch (e) {
                      // fall back to img below
                    }

                    // Fallback: render plain img tag for hosts not configured in next.config.js
                    return (
                      <>
                        <img
                          src={imageUrl}
                          alt={plant.name || "Plant image"}
                          className="object-cover w-full h-full"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      </>
                    );
                  })()}
                </div>
              ) : null}

              <CardHeader className="p-4 flex-grow">
                <CardTitle className="text-xl text-center">
                  {plant.name}
                </CardTitle>
              </CardHeader>

              <CardContent className="p-4 pt-0 text-sm text-muted-foreground flex justify-around items-center mt-auto">
                <div
                  className="flex flex-col items-center gap-1 text-center"
                  title={`แสง: ${plant.light}`}
                >
                  <LightIcon className="w-5 h-5 text-amber-500" />
                  <span className="text-xs">{plant.light}</span>
                </div>
                <div
                  className="flex flex-col items-center gap-1 text-center"
                  title={`น้ำ: ${plant.water_needs}`}
                >
                  <WaterIcon className="w-5 h-5 text-sky-500" />
                  <span className="text-xs">{plant.water_needs}</span>
                </div>
                <div
                  className="flex flex-col items-center gap-1 text-center"
                  title="ช่วงอุณหภูมิ"
                >
                  <Thermometer className="w-5 h-5 text-red-500" />
                  <div className="flex items-center text-xs">
                    <ArrowDown size={12} className="text-blue-400" />{" "}
                    {tempRange[0]}°{" "}
                    <ArrowUp size={12} className="text-red-400" />{" "}
                    {tempRange[1]}°
                  </div>
                </div>
                <div
                  className="flex flex-col items-center gap-1 text-center"
                  title="ช่วงความชื้น"
                >
                  <Wind className="w-5 h-5 text-cyan-500" />
                  <div className="flex items-center text-xs">
                    <ArrowDown size={12} className="text-blue-400" />{" "}
                    {humidityRange[0]}%{" "}
                    <ArrowUp size={12} className="text-red-400" />{" "}
                    {humidityRange[1]}%
                  </div>
                </div>
              </CardContent>
              {showImageUrls && (
                <div className="p-2 text-xs text-left text-muted-foreground break-all">
                  <strong className="block">URL:</strong>
                  <span>{imageUrl}</span>
                </div>
              )}
            </Card>
          );
        })}
      </CardContent>
    </Card>
  );
}
