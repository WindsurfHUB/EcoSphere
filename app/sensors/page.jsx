'use client';
import { useState, useEffect, useMemo } from 'react';
import { SensorDisplay } from "@/components/dashboard/sensor-display";
import { HistoricalData } from "@/components/dashboard/historical-data";
import { Button } from '@/components/ui/button';
import { format, parseISO } from 'date-fns';
import { Skeleton } from '@/components/ui/skeleton';
import { mqttClient } from '@/lib/mqtt';

const CLIENT_ID = '34f970ae-04f2-47cc-96e6-aa77c131f65d';

export default function SensorsPage() {
  const [loading, setLoading] = useState(true);
  const [sensorData, setSensorData] = useState({ temperature: 0, humidity: 0, soilMoisture: 0 });
  
  const [hourlyTemp, setHourlyTemp] = useState([]);
  const [hourlyMoisture, setHourlyMoisture] = useState([]);
  const [hourlyHumidity, setHourlyHumidity] = useState([]);

  const [dailyTemp, setDailyTemp] = useState([]);
  const [dailyMoisture, setDailyMoisture] = useState([]);
  const [dailyHumidity, setDailyHumidity] = useState([]);
  
  const [activeSensor, setActiveSensor] = useState('all');
  const [timeFrame, setTimeFrame] = useState('hour');

  // Removed fetchHistoricalData as it's causing CORS issues.

  useEffect(() => {
    // We will no longer fetch historical data due to CORS. 
    // We can re-enable this if the server CORS policy is updated.
    setLoading(false);

    const topic = `dashboard/${CLIENT_ID}`;

    const handleClientMessage = (event) => {
        const { payload } = event.detail;
        
        const newSensorData = {
          temperature: payload.temp || 0,
          humidity: payload.humi || 0,
          soilMoisture: payload.soil || 0,
        };
        setSensorData(newSensorData);

        const newPoint = { time: format(new Date(), "HH:mm"), value: payload.value };
        if (typeof payload.temp !== 'undefined') {
            setHourlyTemp(prev => [...prev.slice(-23), { time: format(new Date(), "HH:mm"), value: payload.temp }]);
        }
        if (typeof payload.humi !== 'undefined') {
            setHourlyHumidity(prev => [...prev.slice(-23), { time: format(new Date(), "HH:mm"), value: payload.humi }]);
        }
        if (typeof payload.soil !== 'undefined') {
            setHourlyMoisture(prev => [...prev.slice(-23), { time: format(new Date(), "HH:mm"), value: payload.soil }]);
        }
    };
    
    const handleClientConnected = () => {
        console.log('Subscribing to topic for sensor page...');
        mqttClient.subscribe(topic);
    };

    document.addEventListener('client.message', handleClientMessage);
    document.addEventListener('client.connected', handleClientConnected);
    
    if (mqttClient.client.connected) {
      handleClientConnected();
    }
    
    return () => {
        document.removeEventListener('client.message', handleClientMessage);
        document.removeEventListener('client.connected', handleClientConnected);
        if (mqttClient.client.connected) {
          console.log('Unsubscribing from topic on sensor page...');
          mqttClient.unsubscribe(topic);
        }
    };
  }, []);


  const handleSensorClick = (sensorType) => {
    setActiveSensor(current => current === sensorType ? 'all' : sensorType);
  }

  if (loading) {
    return (
      <div className="space-y-8">
        <Skeleton className="h-48 w-full" />
        <div className="flex justify-end gap-2">
            <Skeleton className="h-10 w-24" />
            <Skeleton className="h-10 w-24" />
        </div>
        <Skeleton className="h-80 w-full" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <SensorDisplay 
        sensorData={sensorData}
        hourlyTemp={hourlyTemp}
        hourlyMoisture={hourlyMoisture}
        hourlyHumidity={hourlyHumidity}
        onSensorClick={handleSensorClick}
      />
    </div>
  );
}
