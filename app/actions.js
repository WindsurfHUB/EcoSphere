"use server";

import { suggestSuitablePlants } from "@/ai/flows/suggest-suitable-plants";
import pool from "@/lib/db";

export async function getPlantRecommendations(sensorData, season) {
  try {
    const [plants] = await pool.query("SELECT * FROM plants");
    // Prepare a JSON string similar to previous plantDatabase
    const plantDatabase = JSON.stringify(
      plants.map((p) => ({
        ...p,
        nutrients: p.nutrients ? JSON.parse(p.nutrients) : [],
        seasons: p.seasons ? JSON.parse(p.seasons) : [],
      }))
    );

    const fullInput = {
      ...sensorData,
      season,
      plantDatabase: plantDatabase,
    };
    // Try AI-based recommendations first. If AI fails (missing creds or runtime error),
    // fall back to a local heuristic so the feature remains functional.
    try {
      const recommendations = await suggestSuitablePlants(fullInput);
      return { success: true, data: recommendations };
    } catch (aiError) {
      console.error(
        "AI suggestion failed, falling back to local recommender:",
        aiError
      );

      // Local fallback: score plants by season match and how close current conditions are
      const plantsArray = JSON.parse(plantDatabase);

      const fallback = plantsArray.map((p) => {
        const name = p.name || p.plantName || "Unknown";
        const seasons = Array.isArray(p.seasons) ? p.seasons : [];
        const tempRange =
          Array.isArray(p.temp_range_celsius) &&
          p.temp_range_celsius.length >= 2
            ? p.temp_range_celsius
            : [0, 0];
        const humRange =
          Array.isArray(p.humidity_percent) && p.humidity_percent.length >= 2
            ? p.humidity_percent
            : [0, 0];

        let score = 0;
        // season match is important
        if (seasons.includes(season)) score += 40;

        // temperature closeness (up to 40 points)
        const temp = Number(sensorData.temperature || 0);
        const tempMin = Number(tempRange[0]);
        const tempMax = Number(tempRange[1]);
        if (temp >= tempMin && temp <= tempMax) {
          score += 30;
        } else {
          const dist = Math.min(
            Math.abs(temp - tempMin),
            Math.abs(temp - tempMax)
          );
          score += Math.max(0, 30 - dist); // penalize by distance
        }

        // humidity closeness (up to 20 points)
        const hum = Number(sensorData.humidity || 0);
        const humMin = Number(humRange[0]);
        const humMax = Number(humRange[1]);
        if (hum >= humMin && hum <= humMax) {
          score += 20;
        } else {
          const hdist = Math.min(
            Math.abs(hum - humMin),
            Math.abs(hum - humMax)
          );
          score += Math.max(0, 20 - hdist);
        }

        const rounded = Math.max(0, Math.min(100, Math.round(score)));

        const reasoningParts = [];
        if (seasons.includes(season))
          reasoningParts.push(`เหมาะกับฤดู ${season}`);
        if (temp >= tempMin && temp <= tempMax)
          reasoningParts.push("อุณหภูมิปัจจุบันเหมาะสม");
        if (hum >= humMin && hum <= humMax)
          reasoningParts.push("ความชื้นปัจจุบันเหมาะสม");
        if (!reasoningParts.length)
          reasoningParts.push("อาจต้องการการดูแลเพิ่มเติม");

        return {
          plantName: name,
          suitabilityScore: rounded,
          reasoning: reasoningParts.join(" · "),
        };
      });

      // sort desc by score and return top results
      fallback.sort((a, b) => b.suitabilityScore - a.suitabilityScore);
      return { success: true, data: fallback.slice(0, 10) };
    }
  } catch (error) {
    console.error("Error getting plant recommendations:", error);
    return {
      success: false,
      error: "Failed to get recommendations. Please try again.",
    };
  }
}
