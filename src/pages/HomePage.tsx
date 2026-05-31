import { useEffect, useState } from "react";
import { movieService } from "@/services/movie.service";
import type { Movie } from "@/types/movie";
import Navbar from "@/components/ui/navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, Play, Bookmark } from "lucide-react";

export default function HomePage() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadMovies() {
      try {
        const data = await movieService.getPopularMovies();
        setMovies(data);
      } catch (error) {
        console.error("Error loading movies:", error);
      } finally {
        setLoading(false);
      }
    }

    loadMovies();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-black via-slate-900 to-black text-white">
        <div className="space-y-4 text-center">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-slate-600 border-t-white mx-auto"></div>
          <p className="text-lg font-medium">Cargando películas premium...</p>
        </div>
      </div>
    );
  }

  const featuredMovie = movies[0];

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-slate-950 to-black text-white">
      {/* Navbar */}
      <Navbar />

      {/* Hero / Featured Section */}
      {featuredMovie && (
        <section className="relative overflow-hidden px-4 pt-8 pb-16 sm:px-6 lg:px-8">
          <div className="relative grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            {/* Left side - Content */}
            <div className="relative z-10 space-y-6 lg:space-y-8">
              <div className="space-y-2">
                <Badge variant="secondary" className="w-fit">
                  En Tendencia
                </Badge>
                <h1 className="text-4xl leading-tight font-bold tracking-tight sm:text-5xl lg:text-6xl">
                  {featuredMovie.title}
                </h1>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2 rounded-full bg-gradient-to-r from-yellow-400 to-orange-400 px-4 py-2">
                  <Star className="h-5 w-5 fill-current text-yellow-900" />
                  <span className="font-bold text-yellow-900">
                    {featuredMovie.vote_average.toFixed(1)}/10
                  </span>
                </div>
                <span className="text-sm font-medium text-slate-300">
                  {featuredMovie.release_date?.split("-")[0]}
                </span>
              </div>

              <p className="line-clamp-3 text-base leading-relaxed text-slate-300 sm:text-lg">
                {featuredMovie.overview}
              </p>

              <div className="flex gap-3 pt-4">
                <Button
                  className="gap-2 bg-gradient-to-r from-blue-600 to-blue-500 px-6 py-6 text-base font-semibold hover:from-blue-700 hover:to-blue-600"
                  size="lg"
                >
                  <Play className="h-5 w-5" />
                  Ver Ahora
                </Button>
                <Button
                  variant="outline"
                  className="gap-2 border border-slate-600 px-6 py-6 text-base font-semibold hover:bg-slate-800"
                  size="lg"
                >
                  <Bookmark className="h-5 w-5" />
                  Guardar
                </Button>
              </div>
            </div>

            {/* Right side - Image */}
            <div className="relative h-96 overflow-hidden rounded-2xl shadow-2xl sm:h-[500px] lg:h-[550px]">
              <img
                src={movieService.getImageUrl(featuredMovie.poster_path) || ""}
                alt={featuredMovie.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-l from-black via-transparent to-transparent opacity-60"></div>
            </div>
          </div>
        </section>
      )}

      {/* Section Divider */}
      <div className="px-4 pb-8 sm:px-6 lg:px-8">
        <div className="h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent"></div>
      </div>

      {/* Main Content */}
      <main className="space-y-12 px-4 pb-16 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="space-y-2">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
            Películas Populares
          </h2>
          <p className="text-slate-400">Descubre el mejor cine del momento</p>
        </div>

        {/* Movies grid */}
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {movies.map((movie) => (
            <div
              key={movie.id}
              className="group/movie relative h-full overflow-hidden rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 ring-1 ring-slate-800 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/20 hover:ring-slate-600"
            >
              {/* Image Container */}
              <div className="relative h-72 overflow-hidden">
                <img
                  src={movieService.getImageUrl(movie.poster_path) || ""}
                  alt={movie.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover/movie:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 transition-opacity duration-500 group-hover/movie:opacity-100"></div>

                {/* Hover Action Button */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-500 group-hover/movie:opacity-100">
                  <Button
                    size="icon"
                    className="h-12 w-12 rounded-full bg-blue-600 shadow-lg hover:bg-blue-700"
                  >
                    <Play className="h-5 w-5" />
                  </Button>
                </div>

                {/* Rating Badge */}
                <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-black/70 px-3 py-1.5 ring-1 ring-yellow-400/30 backdrop-blur-sm">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-bold text-yellow-400">
                    {movie.vote_average.toFixed(1)}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="space-y-3 p-4">
                <h3 className="line-clamp-2 text-sm leading-snug font-bold transition-colors duration-300 group-hover/movie:text-blue-400 sm:text-base">
                  {movie.title}
                </h3>

                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-400">
                    {movie.release_date?.split("-")[0]}
                  </span>
                  <Badge variant="ghost" className="h-5 text-xs">
                    {movie.vote_average > 7 ? "TOP" : "NUEVO"}
                  </Badge>
                </div>

                <p className="line-clamp-2 text-xs leading-relaxed text-slate-500">
                  {movie.overview}
                </p>

                {/* Buttons */}
                <div className="flex gap-2 pt-2">
                  <Button
                    size="sm"
                    className="flex-1 bg-gradient-to-r from-blue-600 to-blue-500 text-xs font-semibold hover:from-blue-700 hover:to-blue-600"
                  >
                    Ver
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="px-2 hover:bg-slate-800"
                  >
                    <Bookmark className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
