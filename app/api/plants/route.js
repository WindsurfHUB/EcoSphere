import pool from "@/lib/db";
import { NextResponse } from "next/server";
import { plantDatabase } from "@/lib/data";

export async function GET() {
  try {
    const [rows] = await pool.query("SELECT * FROM plants ORDER BY id");
    // Transform the data to match the expected format
    const parsed = rows.map((r) => ({
      ...r,
      temp_range_celsius: [r.temp_min || 0, r.temp_max || 0],
      humidity_percent: [r.humidity_min || 0, r.humidity_max || 0],
      nutrients: r.nutrients ? JSON.parse(r.nutrients) : [],
      seasons: r.seasons ? JSON.parse(r.seasons) : [],
    }));
    return NextResponse.json(parsed, { headers: { "x-data-source": "db" } });
  } catch (err) {
    console.error("Failed to query plants:", err);
    // If the database is not available (for example on a fresh deploy),
    // fall back to the bundled plant database so the frontend can still function.
    try {
      const fallback = JSON.parse(plantDatabase || "[]");
      return NextResponse.json(fallback, {
        headers: { "x-data-source": "fallback" },
      });
    } catch (parseErr) {
      console.error("Failed to parse fallback plant database:", parseErr);
      return NextResponse.json(
        { error: "Failed to load plants" },
        { status: 500 }
      );
    }
  }
}

export async function POST(request) {
  try {
    const plant = await request.json();
    const connection = await pool.getConnection();

    const [result] = await connection.execute(
      `INSERT INTO plants (
        name, image_url, light, water_needs,
        temp_min, temp_max, humidity_min, humidity_max,
        nutrients, funFact, growingTip, seasons
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        plant.name,
        plant.image_url,
        plant.light,
        plant.water_needs,
        plant.temp_min,
        plant.temp_max,
        plant.humidity_min,
        plant.humidity_max,
        plant.nutrients,
        plant.funFact,
        plant.growingTip,
        plant.seasons,
      ]
    );
    connection.release();

    return NextResponse.json(
      { success: true, id: result.insertId },
      { status: 201 }
    );
  } catch (err) {
    console.error("Failed to add plant:", err);
    return NextResponse.json(
      { error: "Failed to add plant to database" },
      { status: 500 }
    );
  }
}
