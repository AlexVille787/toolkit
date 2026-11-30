import { useAppSelector } from "../store/hooks";
import { selectFavorites } from "../store/selectors";
import MovieCard from "../components/MovieCard";

const FavoritesPage = () => {
  const favorites = useAppSelector(selectFavorites);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Избранные фильмы</h1>

      {favorites.length === 0 ? (
        <div style={{ textAlign: "center", marginTop: "40px", color: "#666" }}>
          <h2>Список избранного пуст</h2>
          <p>Добавьте фильмы из поиска, чтобы они появились здесь.</p>
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
            gap: "20px",
          }}
        >
          {favorites.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
};

export default FavoritesPage;
