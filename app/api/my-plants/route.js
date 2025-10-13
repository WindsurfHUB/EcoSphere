import { pool } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const connection = await pool.getConnection();
    const [rows] = await connection.execute(
      "SELECT id, name, image_url, light, water_needs, temp_min, temp_max, humidity_min, humidity_max FROM plants"
    );
    connection.release();

    return NextResponse.json({ plants: rows });
  } catch (error) {
    console.error("Database error:", error);
    return NextResponse.json(
      { error: "Failed to fetch plants" },
      { status: 500 }
    );
  }
}
