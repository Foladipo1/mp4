import { NextRequest, NextResponse } from "next/server";

const TMDB_BASE_URL = "https://api.themoviedb.org/3";

export async function GET(request: NextRequest) {

    // Using String-deconstruction, extract search parameters from the URL
    const { searchParams } = new URL(request.url);


    const endpoint = searchParams.get("endpoint");
    const query = searchParams.get("query");

    if (!endpoint) {
        return NextResponse.json({ error: "No endpoint provided" }, { status: 400 });
    }

    // if query exists append it to the URL in safe format
    const url = query
        ? `${TMDB_BASE_URL}${endpoint}?query=${encodeURIComponent(query)}`
        : `${TMDB_BASE_URL}${endpoint}`;


    const response = await fetch(url, {
        headers: {
            Authorization: `Bearer ${process.env.TMDB_API_KEY}`,
            "Content-Type": "application/json",
        },
    });

    if (!response.ok) {
        return NextResponse.json({ error: "TMDB API error" }, { status: response.status });
    }

    const data = await response.json();
    
    return NextResponse.json(data);
}