import Hero from "@/components/Hero";
import MovieGridSkeleton from "@/components/MovieGridSkeleton";
import { Suspense } from "react";
import { MovieGrid } from "@/components/movies";

type MoviesSearchParams = {
  q?: string;
  genre?: string | string[];
  sort?: string | string[];
  page?: string | string[];
};

async function MovieResults({
  searchParams,
}: {
  searchParams: Promise<MoviesSearchParams>;
}) {
  const params = await searchParams;
  return <MovieGrid params={params} />;
}

export default function MoviesPage({
  searchParams,
}: {
  searchParams: Promise<MoviesSearchParams>;
}) {
  return (
    <>
      <Hero />
      <Suspense fallback={<MovieGridSkeleton />}>
        <MovieResults searchParams={searchParams} />
      </Suspense>
    </>
  );
}
