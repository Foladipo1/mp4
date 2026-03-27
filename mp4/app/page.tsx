"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import MovieCard from "@/components/MovieCard";
import { Movie } from "@/app/interfaces/movie";

export default function Home() {
    const [query, setQuery] = useState("");
    const [movies, setMovies] = useState<Movie[]>([]);
    const [error, setError] = useState(false);

    useEffect(() => {
        fetch("/api/tmdb?endpoint=/trending/movie/week")
            .then((res) => {
                if (!res.ok) throw new Error();
                return res.json();
            })
            .then((data) => setMovies(data.results))
            .catch(() => setError(true));
    }, []);

    return (
        <main className="min-h-screen bg-gray-900 p-8">
            <h1 className="text-4xl font-bold text-white mb-6">Movies</h1>
            <div className="flex gap-2 mb-8">
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search for a movie..."
                    className="flex-1 px-4 py-2 rounded-lg bg-gray-800 text-white border border-gray-600 focus:outline-none focus:border-blue-500"
                />
                <Link
                    href={`/search/${query}`}
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                    Search
                </Link>
            </div>
            <h2 className="text-xl text-gray-400 mb-4">Trending This Week</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {movies.map((movie) => (
                    <MovieCard
                    key={movie.id}
                    movie={movie} />
                ))}
            </div>
        </main>
    );
}