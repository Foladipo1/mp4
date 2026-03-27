"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import MovieCard from "@/components/MovieCard";
import { Movie } from "@/app/interfaces/movie";

// search functionality
export default function SearchPage() {
    const params = useParams();
    const [movies, setMovies] = useState<Movie[]>([]);
    const [error, setError] = useState(false);

    useEffect(() => {
        // fetch the query and add it to the TMBD API movie endpoint
        fetch(`/api/tmdb?endpoint=/search/movie&query=${params.query}`)
            .then((res) => {
                if (!res.ok) throw new Error();
                return res.json();
            })
            .then((data) => setMovies(data.results))
            .catch(() => setError(true));
    }, [params.query]);

    if (error) return <div className="text-white p-8">Failed to load results.</div>;
    if (!movies.length) return <div className="text-white p-8">Loading...</div>;

    return (
        <main className="min-h-screen bg-gray-900 p-8">
            <h1 className="text-4xl font-bold text-white mb-6">
                Results for "{params.query}"
            </h1>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {/*map over all results*/}
                {movies.map((movie) => (
                    <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>
        </main>
    );
}