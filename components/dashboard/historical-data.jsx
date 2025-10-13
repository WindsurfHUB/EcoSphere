"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartConfig,
} from "@/components/ui/chart";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis, Legend } from "recharts";

const chartConfig = {
  temperature: {
    label: "Temperature (°C)",
    color: "hsl(var(--chart-1))",
  },
  soilMoisture: {
    label: "Soil Moisture (%)",
    color: "hsl(var(--chart-2))",
  },
  humidity: {
    label: "Humidity (%)",
    color: "hsl(var(--chart-3))",
  },
};

const getChartTitle = (activeSensor, timeFrame) => {
  const timeFrameText =
    timeFrame === "hour" ? "แนวโน้ม 12 ชั่วโมง" : "แนวโน้ม 7 วัน";
  switch (activeSensor) {
    case "temperature":
      return `${timeFrameText} อุณหภูมิ`;
    case "soilMoisture":
      return `${timeFrameText} ความชื้นดิน`;
    case "humidity":
      return `${timeFrameText} ความชื้นอากาศ`;
    default:
      return `แนวโน้มสภาพแวดล้อม ${
        timeFrame === "hour" ? "12 ชั่วโมง" : "7 วัน"
      }`;
  }
};

const getChartDescription = (activeSensor, timeFrame) => {
  return "ภาพรวมสภาพแวดล้อมในสวนของคุณ";
};
export function HistoricalData({ data, activeSensor, timeFrame }) {
  const showAll = activeSensor === "all";

  return (
    <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
      <CardHeader>
        <CardTitle className="font-headline text-2xl tracking-tight">
          {getChartTitle(activeSensor, timeFrame)}
        </CardTitle>
        <CardDescription>
          {getChartDescription(activeSensor, timeFrame)}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <AreaChart
            data={data}
            margin={{ top: 5, right: 20, left: -10, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <YAxis
              yAxisId="left"
              orientation="left"
              tickLine={false}
              axisLine={false}
            />
            {showAll && (
              <YAxis
                yAxisId="right"
                orientation="right"
                tickLine={false}
                axisLine={false}
              />
            )}
            <ChartTooltip
              cursor={{ fill: "hsla(var(--muted)/0.5)" }}
              content={<ChartTooltipContent indicator="line" />}
            />
            <Legend />
            <defs>
              <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="hsl(var(--chart-1))"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="hsl(var(--chart-1))"
                  stopOpacity={0.1}
                />
              </linearGradient>
              <linearGradient id="colorMoisture" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="hsl(var(--chart-2))"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="hsl(var(--chart-2))"
                  stopOpacity={0.1}
                />
              </linearGradient>
              <linearGradient id="colorHumidity" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="hsl(var(--chart-3))"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="hsl(var(--chart-3))"
                  stopOpacity={0.1}
                />
              </linearGradient>
            </defs>
            {(showAll || activeSensor === "temperature") && (
              <Area
                yAxisId="left"
                type="monotone"
                dataKey="temperature"
                stroke="hsl(var(--chart-1))"
                fill="url(#colorTemp)"
                strokeWidth={3}
                dot={{ r: 4, strokeWidth: 2 }}
                activeDot={{ r: 6 }}
                name="Temperature"
              />
            )}
            {(showAll || activeSensor === "soilMoisture") && (
              <Area
                yAxisId={showAll ? "right" : "left"}
                type="monotone"
                dataKey="soilMoisture"
                fill="url(#colorMoisture)"
                stroke="hsl(var(--chart-2))"
                strokeWidth={3}
                dot={{ r: 4, strokeWidth: 2 }}
                activeDot={{ r: 6 }}
                name="Soil Moisture"
              />
            )}
            {(showAll || activeSensor === "humidity") && (
              <Area
                yAxisId="left"
                type="monotone"
                dataKey="humidity"
                stroke="hsl(var(--chart-3))"
                fill="url(#colorHumidity)"
                strokeWidth={3}
                dot={{ r: 4, strokeWidth: 2 }}
                activeDot={{ r: 6 }}
                name="Humidity"
              />
            )}
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
