import Link from "next/link";
import { Movie } from "@/app/interfaces/movie";

export default function MovieCard({ movie }: { movie: Movie }) {
    return (
        <Link href={`/movie/${movie.id}`}>
            <div className="bg-gray-800 rounded-lg overflow-hidden hover:scale-105 transition-transform cursor-pointer">
                {movie.poster_path ? (
                    <img
                        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                        alt={movie.title}
                        className="w-full"
                    />
                ) : (
                    <div className="w-full h-64 bg-gray-700 flex items-center justify-center">
                        <span className="text-gray-400">No Image</span>
                    </div>
                )}
                <div className="p-3">
                    <h3 className="text-white font-semibold truncate">{movie.title}</h3>
                </div>
            </div>
        </Link>
    );
}