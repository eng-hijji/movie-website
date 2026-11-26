import MovieHero from "@/components/MovieHero";
import MovieCast from "@/components/MovieCast";
import { getMovieDetails } from "@/lib/tmdb";
import { cacheLife } from "next/cache";

type MoviePageProps = {
  params: Promise<{ "movie-id": string }>;
};

export default async function MoviePage({ params }: MoviePageProps) {
  "use cache";
  cacheLife('hours');
  const { "movie-id": movieId } = await params;
  const movie = await getMovieDetails(movieId);


  return (
    <main>
      <MovieHero movie={movie} />
      <MovieCast movie={movie} />
    </main>
  );
}
