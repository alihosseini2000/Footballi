import { NextRequest, NextResponse } from "next/server";

const BASE_URL = "https://v3.football.api-sports.io";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const endpoint = searchParams.get("endpoint");
  if (!endpoint) return NextResponse.json({ error: "endpoint required" }, { status: 400 });

  const apiKey = process.env.NEXT_PUBLIC_API_FOOTBALL_KEY || "";
  if (!apiKey) return NextResponse.json({ response: [], errors: { key: "not configured" } });

  const params = new URLSearchParams();
  searchParams.forEach((v, k) => { if (k !== "endpoint") params.append(k, v); });

  try {
    const res = await fetch(`${BASE_URL}/${endpoint}${params.toString() ? `?${params}` : ""}`, {
      headers: { "x-apisports-key": apiKey },
      next: { revalidate: 30 },
    });
    const data = await res.json();
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ error: "fetch failed", response: [] }, { status: 500 });
  }
}
