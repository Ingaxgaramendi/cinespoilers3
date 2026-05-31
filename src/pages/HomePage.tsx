import { useEffect } from "react";
import { movieService } from "@/services/movie.service";

export default function HomePage() {
  useEffect(() => {
    movieService.getPopularMovies().then((data) => {
      console.log("Movies:", data);
    });
  }, []);

  return <div className="min-h-screen bg-black text-white">CineSpoilerS</div>;
}
