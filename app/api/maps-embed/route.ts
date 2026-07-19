import { NextResponse } from "next/server";

export async function GET() {
  const apiKey = process.env.GOOGLE_MAPS_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;

  if (!apiKey || !placeId) {
    return NextResponse.json(
      { error: "Missing Google Maps configuration" },
      { status: 500 }
    );
  }

  const url = new URL("https://www.google.com/maps/embed/v1/place");
  url.searchParams.set("key", apiKey);
  url.searchParams.set("q", `place_id:${placeId}`);
  url.searchParams.set("language", "tr");
  url.searchParams.set("zoom", "17");

  return NextResponse.redirect(url.toString(), 302);
}
