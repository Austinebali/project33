"use client";
import { useState } from "react";
import axios from "axios";

export default function Page() {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState("");

  const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;

  const searchMovies = async (e) => {
    e.preventDefault();
    if (!query) return;

    const res = await axios.get(
      `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${query}`
    );
    setMovies(res.data.results);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">🎬 Movie Explorer</h1>

      <form onSubmit={searchMovies} className="flex justify-center mb-6">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for a movie..."
          className="px-4 py-2 w-1/2 border rounded-l-lg"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded-r-lg"
        >
          Search
        </button>
      </form>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="bg-white rounded-xl shadow hover:scale-105 transition p-4"
          >
            {movie.poster_path ? (
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
                className="rounded-lg mb-4"
              />
            ) : (
              <div className="h-64 bg-gray-300 rounded-lg mb-4 flex items-center justify-center">
                No Image
              </div>
            )}
            <h2 className="font-bold text-lg">{movie.title}</h2>
            <p className="text-sm text-gray-600">
              {movie.release_date?.slice(0, 4)} • ⭐ {movie.vote_average}
            </p>
            <p className="text-gray-700 text-sm mt-2 line-clamp-3">
              {movie.overview || "No description available."}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
