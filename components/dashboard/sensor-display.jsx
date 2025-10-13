"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Droplets,
  Thermometer,
  Wind,
  Wifi,
  WifiOff,
  Activity,
  ShieldAlert,
} from "lucide-react";
import { ChartContainer } from "@/components/ui/chart";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  ReferenceArea,
} from "recharts";
import { Badge } from "@/components/ui/badge";
import { useMemo } from "react";
import { IDEAL_RANGES } from "@/lib/data";

const statusConfig = {
  normal: { text: "ปกติ", Icon: Wifi, color: "default" },
  "needs-care": {
    text: "ต้องการการดูแล",
    Icon: ShieldAlert,
    color: "secondary",
  },
  fluctuate: { text: "ผันผวน", Icon: Activity, color: "destructive" },
  offline: { text: "ออฟไลน์", Icon: WifiOff, color: "destructive" },
};

const FLUCTUATION_THRESHOLDS = {
  temperature: 10,
  soilMoisture: 20,
  humidity: 25,
};

function SensorCard({
  title,
  value,
  Icon,
  description,
  data,
  color,
  fluctuationAreas,
  onClick,
  "data-testid": dataTestId,
}) {
  const isClickable = !!onClick;

  const chartId = useMemo(() => `chart-${title.replace(/\s+/g, "-")}`, [title]);
  const gradientId = useMemo(() => `color-${chartId}`, [chartId]);

  return (
    <Card
      className={`shadow-lg hover:shadow-xl transition-all duration-300 ${
        isClickable ? "cursor-pointer hover:border-primary/50" : ""
      }`}
      onClick={onClick}
      data-testid={dataTestId}
    >
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-5 w-5 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-muted-foreground">สถานะ: {description}</p>
        <div className="h-16 mt-2 -ml-2 -mr-4">
          <ChartContainer config={{}} className="h-full w-full">
            <AreaChart
              data={data}
              margin={{ top: 5, right: 0, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={color} stopOpacity={0.4} />
                  <stop offset="95%" stopColor={color} stopOpacity={0.1} />
                </linearGradient>
              </defs>
              <YAxis domain={[0, "dataMax + 10"]} hide />
              <XAxis
                dataKey="time"
                type="category"
                allowDuplicatedCategory={false}
                hide
              />

              {fluctuationAreas.map((area, index) => (
                <ReferenceArea
                  key={index}
                  yAxisId="left"
                  x1={area.x1}
                  x2={area.x2}
                  stroke="transparent"
                  fill="hsl(var(--destructive))"
                  fillOpacity={0.3}
                  ifOverflow="visible"
                />
              ))}

              <Area
                type="monotone"
                dataKey="value"
                stroke={color}
                strokeWidth={2}
                dot={false}
                fill={`url(#${gradientId})`}
                isAnimationActive={false}
              />
            </AreaChart>
          </ChartContainer>
        </div>
      </CardContent>
    </Card>
  );
}

export function SensorDisplay({
  sensorData,
  hourlyTemp,
  hourlyMoisture,
  hourlyHumidity,
  onSensorClick,
}) {
  const { soilMoisture, temperature, humidity } = sensorData;

  const calculateFluctuationAreas = (data, threshold) => {
    const areas = [];
    if (!data || data.length < 2) return areas;

    let inFluctuation = false;
    let start = null;

    for (let i = 1; i < data.length; i++) {
      const isFluctuatingNow =
        Math.abs(data[i].value - data[i - 1].value) > threshold;
      if (isFluctuatingNow && !inFluctuation) {
        inFluctuation = true;
        start = data[i - 1].time;
      } else if (!isFluctuatingNow && inFluctuation) {
        inFluctuation = false;
        if (start) {
          areas.push({ x1: start, x2: data[i - 1].time });
          start = null;
        }
      }
    }
    if (inFluctuation && start) {
      areas.push({ x1: start, x2: data[data.length - 1].time });
    }
    return areas;
  };

  const tempFluctuations = useMemo(
    () =>
      calculateFluctuationAreas(hourlyTemp, FLUCTUATION_THRESHOLDS.temperature),
    [hourlyTemp]
  );
  const moistureFluctuations = useMemo(
    () =>
      calculateFluctuationAreas(
        hourlyMoisture,
        FLUCTUATION_THRESHOLDS.soilMoisture
      ),
    [hourlyMoisture]
  );
  const humidityFluctuations = useMemo(
    () =>
      calculateFluctuationAreas(
        hourlyHumidity,
        FLUCTUATION_THRESHOLDS.humidity
      ),
    [hourlyHumidity]
  );

  const status = useMemo(() => {
    if (temperature === 0 && humidity === 0 && soilMoisture === 0) {
      return "offline";
    }
    if (
      tempFluctuations.length > 0 ||
      moistureFluctuations.length > 0 ||
      humidityFluctuations.length > 0
    ) {
      return "fluctuate";
    }
    const isTempNormal =
      temperature >= IDEAL_RANGES.temperature.min &&
      temperature <= IDEAL_RANGES.temperature.max;
    const isMoistureNormal =
      soilMoisture >= IDEAL_RANGES.soilMoisture.min &&
      soilMoisture <= IDEAL_RANGES.soilMoisture.max;
    const isHumidityNormal =
      humidity >= IDEAL_RANGES.humidity.min &&
      humidity <= IDEAL_RANGES.humidity.max;

    if (!isTempNormal || !isMoistureNormal || !isHumidityNormal) {
      return "needs-care";
    }

    return "normal";
  }, [
    temperature,
    humidity,
    soilMoisture,
    tempFluctuations,
    moistureFluctuations,
    humidityFluctuations,
  ]);

  const getStatusDescription = (type, value) => {
    if (value === 0 && status === "offline") return "ไม่มีข้อมูล";
    if (status === "fluctuate") return "ผันผวน";

    const range = IDEAL_RANGES[type];
    if (value < range.min) return "ต่ำเกินไป";
    if (value > range.max) return "สูงเกินไป";
    return "เหมาะสม";
  };

  const currentStatus = statusConfig[status];
  const StatusIcon = currentStatus.Icon;

  const handleCardClick = (sensorType) => {
    if (onSensorClick) {
      onSensorClick(sensorType);
    }
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-2">
        <h2 className="text-2xl font-bold font-headline tracking-tight">
          ระบบเซ็นเซอร์
        </h2>
        <Badge
          variant={currentStatus.color}
          className="flex items-center gap-2 text-sm sm:text-base py-1 px-3"
        >
          <StatusIcon className="h-4 w-4" />
          <span>สถานะ: {currentStatus.text}</span>
        </Badge>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <SensorCard
          title="ความชื้นดิน"
          value={
            soilMoisture === 0 && status === "offline"
              ? "-"
              : `${soilMoisture.toFixed(0)}%`
          }
          Icon={Droplets}
          description={getStatusDescription("soilMoisture", soilMoisture)}
          data={hourlyMoisture}
          color="hsl(var(--chart-2))"
          fluctuationAreas={moistureFluctuations}
          onClick={
            onSensorClick ? () => handleCardClick("soilMoisture") : undefined
          }
          data-testid="soil-moisture-card"
        />
        <SensorCard
          title="อุณหภูมิ"
          value={
            temperature === 0 && status === "offline"
              ? "-"
              : `${temperature.toFixed(0)}°C`
          }
          Icon={Thermometer}
          description={getStatusDescription("temperature", temperature)}
          data={hourlyTemp}
          color="hsl(var(--chart-1))"
          fluctuationAreas={tempFluctuations}
          onClick={
            onSensorClick ? () => handleCardClick("temperature") : undefined
          }
          data-testid="temperature-card"
        />
        <SensorCard
          title="ความชื้นอากาศ"
          value={
            humidity === 0 && status === "offline"
              ? "-"
              : `${humidity.toFixed(0)}%`
          }
          Icon={Wind}
          description={getStatusDescription("humidity", humidity)}
          data={hourlyHumidity}
          color="hsl(var(--chart-3))"
          fluctuationAreas={humidityFluctuations}
          onClick={
            onSensorClick ? () => handleCardClick("humidity") : undefined
          }
          data-testid="humidity-card"
        />
      </div>
    </div>
  );
}
