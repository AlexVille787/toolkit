import { useAppSelector } from "../store/hooks";
import { selectSearchResults } from "../store/selectors";
import MovieCard from "./MovieCard";

const MovieList = () => {
  const movies = useAppSelector(selectSearchResults);

  if (movies.length === 0) return null;

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
        gap: "20px",
        width: "100%",
      }}
    >
      {movies.map((movie) => (
        <MovieCard key={movie.imdbID} movie={movie} />
      ))}
    </div>
  );
};

export default MovieList;
