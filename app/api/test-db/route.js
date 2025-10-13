import pool from "@/lib/db";

export async function GET() {
  try {
    // Get all plants with proper JSON parsing in the query
    const [rows] = await pool.query(`
      SELECT 
        id,
        name,
        image_id,
        light,
        water_needs,
        temp_min,
        temp_max,
        humidity_min,
        humidity_max,
        JSON_VALID(nutrients) as has_valid_nutrients,
        nutrients,
        funFact,
        growingTip,
        JSON_VALID(seasons) as has_valid_seasons,
        seasons,
        created_at
      FROM plants 
      ORDER BY id
    `);

    // Map the results and safely parse JSON fields
    const parsed = rows.map((row) => {
      try {
        return {
          ...row,
          // Parse nutrients if it's a valid JSON string, otherwise use empty array
          nutrients: row.has_valid_nutrients ? 
            JSON.parse(row.nutrients) : 
            (typeof row.nutrients === 'string' ? row.nutrients.split(',') : []),
          
          // Parse seasons if it's a valid JSON string, otherwise use empty array
          seasons: row.has_valid_seasons ? 
            JSON.parse(row.seasons) : 
            (typeof row.seasons === 'string' ? row.seasons.split(',') : []),
          
          // Clean up the validation fields
          has_valid_nutrients: undefined,
          has_valid_seasons: undefined
        };
      } catch (e) {
        console.error('Error parsing row:', row.id, e);
        return {
          ...row,
          nutrients: [],
          seasons: [],
          has_valid_nutrients: undefined,
          has_valid_seasons: undefined
        };
      }
    });

    return new Response(JSON.stringify(parsed), {
      status: 200,
      headers: { 
        "Content-Type": "application/json",
        // Add CORS headers if needed
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, OPTIONS"
      },
    });
  } catch (err) {
    console.error("Failed to query plants:", err);
    return new Response(
      JSON.stringify({ 
        error: "Failed to load plants",
        details: process.env.NODE_ENV === 'development' ? err.message : undefined
      }), 
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}