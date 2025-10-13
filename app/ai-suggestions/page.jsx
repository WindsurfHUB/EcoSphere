"use client";

import { useState, useMemo, useEffect } from "react";
import { PlantRecommender } from "@/components/dashboard/plant-recommender";
import { PlantDatabase } from "@/components/dashboard/plant-database";
import { PlantDetail } from "@/components/dashboard/plant-detail";
import { SeasonSelector } from "@/components/dashboard/season-selector";
// plant data is now loaded from the database via API
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { mqttClient } from "@/lib/mqtt";

const CLIENT_ID = "34f970ae-04f2-47cc-96e6-aa77c131f65d";

export default function AiSuggestionsPage() {
  const [loading, setLoading] = useState(true);
  const [sensorData, setSensorData] = useState({
    temperature: 0,
    humidity: 0,
    soilMoisture: 0,
  });
  const [allPlants, setAllPlants] = useState([]);

  useEffect(() => {
    let mounted = true;
    fetch("/api/plants")
      .then((r) => {
        if (!mounted) return [];
        if (!r.ok) {
          console.warn(`/api/plants responded with status ${r.status}`);
          return [];
        }
        return r.json();
      })
      .then((data) => {
        if (!mounted) return;
        // Accept two shapes: array (legacy) or { data: [...], source }
        if (Array.isArray(data)) {
          setAllPlants(data);
        } else if (data && Array.isArray(data.data)) {
          setAllPlants(data.data);
        } else {
          console.warn("/api/plants returned unexpected data shape", data);
          setAllPlants([]);
        }
      })
      .catch((err) => {
        console.error("Failed to load plants from API", err);
        if (mounted) setAllPlants([]);
      });
    return () => {
      mounted = false;
    };
  }, []);
  const [selectedPlant, setSelectedPlant] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState("hot");

  useEffect(() => {
    const topic = `dashboard/${CLIENT_ID}`;

    const handleClientMessage = (event) => {
      const { payload } = event.detail;

      const newSensorData = {
        temperature: payload.temp || 0,
        humidity: payload.humi || 0,
        soilMoisture: payload.soil || 0,
      };
      setSensorData(newSensorData);
    };

    const handleClientConnected = () => {
      console.log("Subscribing to topic for AI suggestions...");
      mqttClient.subscribe(topic);
      setLoading(false);
    };

    document.addEventListener("client.message", handleClientMessage);
    document.addEventListener("client.connected", handleClientConnected);

    if (mqttClient.client.connected) {
      handleClientConnected();
    } else {
      // If not connected, we might still want to show the page without live data
      setLoading(false);
    }

    return () => {
      document.removeEventListener("client.message", handleClientMessage);
      document.removeEventListener("client.connected", handleClientConnected);
      if (mqttClient.client.connected) {
        console.log("Unsubscribing from topic on AI suggestions...");
        mqttClient.unsubscribe(topic);
      }
    };
  }, []);

  const filteredPlants = useMemo(() => {
    if (!Array.isArray(allPlants)) return [];
    return allPlants.filter(
      (plant) =>
        Array.isArray(plant.seasons) && plant.seasons.includes(selectedSeason)
    );
  }, [allPlants, selectedSeason]);

  const handleSelectPlant = (plant) => {
    setSelectedPlant(plant);
  };

  const handleClearSelection = () => {
    setSelectedPlant(null);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      <div className="lg:col-span-1">
        {selectedPlant ? (
          <PlantDetail plant={selectedPlant} onBack={handleClearSelection} />
        ) : loading ? (
          <Card>
            <CardHeader>
              <Skeleton className="h-8 w-48 mb-4" />
              <Skeleton className="h-4 w-full" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-12 w-full mb-6" />
              <div className="space-y-3">
                <Skeleton className="h-24 w-full" />
              </div>
            </CardContent>
          </Card>
        ) : (
          <PlantRecommender
            sensorData={sensorData}
            selectedSeason={selectedSeason}
          />
        )}
      </div>
      <div className="lg:col-span-2 space-y-6">
        <Card>
          <CardContent className="p-4">
            <SeasonSelector
              selectedSeason={selectedSeason}
              onSeasonChange={setSelectedSeason}
            />
          </CardContent>
        </Card>
        <PlantDatabase
          plants={filteredPlants}
          onPlantSelect={handleSelectPlant}
        />
      </div>
    </div>
  );
}
