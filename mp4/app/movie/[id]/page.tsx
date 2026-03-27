"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { MovieDetail } from "@/app/interfaces/movie";

export default function MoviePage() {
    const params = useParams();
    const [movie, setMovie] = useState<MovieDetail | null>(null);
    const [error, setError] = useState(false);

    useEffect(() => {
        fetch(`/api/tmdb?endpoint=/movie/${params.id}`)
            .then((res) => {
                if (!res.ok) throw new Error();
                return res.json();
            })
            .then((data) => setMovie(data))
            .catch(() => setError(true));
    }, [params.id]);


    if (error) return <div className="text-white p-8">Failed to load movie.</div>;
    if (!movie) return <div className="text-white p-8">Loading...</div>;

    return (
        <main className="min-h-screen bg-gray-900 text-white p-8">
            <div className="flex flex-col md:flex-row gap-8">
                {movie.poster_path ? (
                    <img
                        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                        alt={movie.title}
                        className="w-64 rounded-lg shrink-0"
                    />
                ) :
                (
                    <div className="w-64 h-96 bg-gray-700 rounded-lg flex items-center justify-center shrink-0">
                        <span className="text-gray-400">No Image</span>
                    </div>
                )}
                <div>
                    <h1 className="text-4xl font-bold mb-2">{movie.title}</h1>
                    <div className="flex gap-4 text-gray-400 text-sm mb-4">
                        <span>{movie.vote_average.toFixed(1)}</span>
                        <span>{movie.release_date?.slice(0, 4)}</span>
                        <span>{movie.runtime} min</span>
                    </div>
                    <div className="flex gap-2 flex-wrap mb-4">
                        {movie.genres.map((g) => (
                            <span key={g.id} className="bg-blue-600 text-xs px-2 py-1 rounded-full">
                                {g.name}
                            </span>
                        ))}
                    </div>
                    <p className="text-gray-300 leading-relaxed">{movie.overview}</p>
                </div>
            </div>
        </main>
    );
}