'use client';
import { useState } from 'react';
import { myPlants as initialPlants } from "@/lib/data";
import { MyPlants } from '@/components/dashboard/my-plants';
import { PlantStatusDetail } from '@/components/dashboard/plant-status-detail';

// Mock logs for demonstration
const mockLogs = [
    { id: '1', date: '2024-07-20', message: 'Watered.', type: 'water' },
    { id: '2', date: '2024-07-19', message: 'Soil was a bit dry.', type: 'alert' },
    { id: '3', date: '2024-07-18', message: 'Watered.', type: 'water' },
    { id: '4', date: '2024-07-17', message: 'Looking healthy!', type: 'info' },
];

export default function FarmManagementPage() {
  const [plants, setPlants] = useState(initialPlants);
  const [selectedPlant, setSelectedPlant] = useState(null);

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
            <PlantStatusDetail plant={selectedPlant} logs={mockLogs} onBack={handleClearSelection} />
        </div>
      ) : (
        <MyPlants plants={plants} onPlantSelect={handleSelectPlant} />
      )}
    </div>
  );
}
