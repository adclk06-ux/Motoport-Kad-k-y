import { NextResponse } from "next/server";
import { getGooglePlaceData } from "@/lib/google-place";

export async function GET() {
  const data = await getGooglePlaceData();
  if (!data) {
    return NextResponse.json(
      { error: "Google Places data could not be retrieved" },
      { status: 503 }
    );
  }
  return NextResponse.json(data);
}
