import pool from "@/lib/db";

export async function POST(request) {
  try {
    const plant = await request.json();

    const [result] = await pool.query(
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

    return new Response(
      JSON.stringify({ success: true, id: result.insertId }),
      {
        status: 201,
        headers: { "Content-Type": "application/json" },
      }
    );
  } catch (err) {
    console.error("Failed to add plant:", err);
    return new Response(
      JSON.stringify({ error: "Failed to add plant to database" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
