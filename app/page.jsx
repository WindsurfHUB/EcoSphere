"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { SensorDisplay } from "@/components/dashboard/sensor-display";
import { Alerts } from "@/components/dashboard/alerts";
import { MyPlantsSummary } from "@/components/dashboard/my-plants-summary";
import { getAlerts, IDEAL_RANGES } from "@/lib/data";
import Loading from "./loading";
import { format } from "date-fns";
import { mqttClient } from "@/lib/mqtt";

const CLIENT_ID = "34f970ae-04f2-47cc-96e6-aa77c131f65d";

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [sensorData, setSensorData] = useState({
    temperature: 0,
    humidity: 0,
    soilMoisture: 0,
  });
  const [hourlyTemp, setHourlyTemp] = useState([]);
  const [hourlyMoisture, setHourlyMoisture] = useState([]);
  const [hourlyHumidity, setHourlyHumidity] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [plants, setPlants] = useState([]);
  const router = useRouter();

  useEffect(() => {
    const topic = `dashboard/${CLIENT_ID}`;

    // Load plants from API (falls back to bundled data if DB not available on server)
    let mounted = true;
    fetch("/api/plants")
      .then((r) => r.json())
      .then((data) => {
        if (!mounted) return;
        if (Array.isArray(data)) {
          setPlants(data.map((p) => ({ ...p, status: "healthy" })));
        } else {
          console.warn("/api/plants returned unexpected data", data);
        }
      })
      .catch((err) => console.error("Failed to load plants for homepage", err));

    const handleClientMessage = (event) => {
      const { payload } = event.detail;

      const newSensorData = {
        temperature: payload.temp || 0,
        humidity: payload.humi || 0,
        soilMoisture: payload.soil || 0,
      };
      setSensorData(newSensorData);

      const now = format(new Date(), "HH:mm");
      if (typeof payload.temp !== "undefined") {
        setHourlyTemp((prev) => [
          ...prev.slice(-11),
          { time: now, value: payload.temp },
        ]);
      }
      if (typeof payload.humi !== "undefined") {
        setHourlyHumidity((prev) => [
          ...prev.slice(-11),
          { time: now, value: payload.humi },
        ]);
      }
      if (typeof payload.soil !== "undefined") {
        setHourlyMoisture((prev) => [
          ...prev.slice(-11),
          { time: now, value: payload.soil },
        ]);
      }
    };

    const handleClientConnected = () => {
      console.log("Subscribing to topic...");
      mqttClient.subscribe(topic);
      setLoading(false);
    };

    document.addEventListener("client.message", handleClientMessage);
    document.addEventListener("client.connected", handleClientConnected);

    if (mqttClient.client.connected) {
      handleClientConnected();
    }

    return () => {
      document.removeEventListener("client.message", handleClientMessage);
      document.removeEventListener("client.connected", handleClientConnected);
      if (mqttClient.client.connected) {
        console.log("Unsubscribing from topic...");
        mqttClient.unsubscribe(topic);
      }
    };
  }, []);

  useEffect(() => {
    const { temperature, soilMoisture, humidity } = sensorData;

    let currentStatus = "normal";
    if (temperature === 0 && soilMoisture === 0 && humidity === 0) {
      currentStatus = "offline";
    } else if (
      temperature < IDEAL_RANGES.temperature.min ||
      temperature > IDEAL_RANGES.temperature.max ||
      soilMoisture < IDEAL_RANGES.soilMoisture.min ||
      soilMoisture > IDEAL_RANGES.soilMoisture.max ||
      humidity < IDEAL_RANGES.humidity.min ||
      humidity > IDEAL_RANGES.humidity.max
    ) {
      currentStatus = "needs-care";
    }

    setAlerts(getAlerts(sensorData, currentStatus));

    const updatedPlants = plants.map((plant) => {
      let newStatus = "healthy";
      if (currentStatus === "offline") {
        newStatus = "healthy";
      } else if (temperature > IDEAL_RANGES.temperature.max) {
        newStatus = "dehydrated";
      } else if (soilMoisture < IDEAL_RANGES.soilMoisture.min) {
        newStatus = "needs-water";
      } else if (soilMoisture > IDEAL_RANGES.soilMoisture.max) {
        newStatus = "overwatered";
      } else if (
        humidity > IDEAL_RANGES.humidity.max ||
        humidity < IDEAL_RANGES.humidity.min
      ) {
        newStatus = "needs-care";
      } else if (temperature < IDEAL_RANGES.temperature.min) {
        newStatus = "needs-care";
      }
      return { ...plant, status: newStatus };
    });
    setPlants(updatedPlants);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sensorData]);

  const handleSensorClick = () => {
    router.push("/sensors");
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
      <div className="lg:col-span-3">
        <SensorDisplay
          sensorData={sensorData}
          hourlyTemp={hourlyTemp}
          hourlyMoisture={hourlyMoisture}
          hourlyHumidity={hourlyHumidity}
          onSensorClick={handleSensorClick}
        />
      </div>
      <div className="md:col-span-2 lg:col-span-1 rounded-xl">
        <Alerts alerts={alerts} />
      </div>
      <div className="md:col-span-2 lg:col-span-2 rounded-xl">
        <MyPlantsSummary plants={plants} />
      </div>
    </div>
  );
}
