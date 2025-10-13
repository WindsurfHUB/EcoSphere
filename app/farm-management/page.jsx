"use client";
import { useState, useEffect } from "react";
import { MyPlants } from "@/components/dashboard/my-plants";
import { PlantStatusDetail } from "@/components/dashboard/plant-status-detail";
import { myPlants } from "@/lib/data";

// Toggle to use mock plant data instead of calling /api/plants
const MOCK_MODE = true;

// Mock logs for demonstration
const mockLogs = [
  { id: "1", date: "2024-07-20", message: "Watered.", type: "water" },
  {
    id: "2",
    date: "2024-07-19",
    message: "Soil was a bit dry.",
    type: "alert",
  },
  { id: "3", date: "2024-07-18", message: "Watered.", type: "water" },
  { id: "4", date: "2024-07-17", message: "Looking healthy!", type: "info" },
];

export default function FarmManagementPage() {
  const [plants, setPlants] = useState([]);
  const [selectedPlant, setSelectedPlant] = useState(null);

  useEffect(() => {
    let mounted = true;

    if (MOCK_MODE) {
      // Use bundled mock plants and skip network fetch.
      setPlants(Array.isArray(myPlants) ? myPlants : []);
      return () => (mounted = false);
    }

    fetch("/api/plants")
      .then((r) => r.json())
      .then((data) => {
        if (!mounted) return;
        if (Array.isArray(data)) setPlants(data);
      })
      .catch((err) =>
        console.error("Failed to load plants for farm page", err)
      );
    return () => (mounted = false);
  }, []);

  const handleSelectPlant = (plant) => {
    setSelectedPlant(plant);
  };

  const handleClearSelection = () => {
    setSelectedPlant(null);
  };

  return (
    <div>
      {selectedPlant ? (
        <div className="max-w-2xl mx-auto">
          <PlantStatusDetail
            plant={selectedPlant}
            logs={mockLogs}
            onBack={handleClearSelection}
          />
        </div>
      ) : (
        <MyPlants plants={plants} onPlantSelect={handleSelectPlant} />
      )}
    </div>
  );
}
