import { Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { toggleFavorite } from "../store/favoritesSlice";
import { selectIsFavorite } from "../store/selectors";
import { MovieSearchResult } from "../types";

interface MovieCardProps {
  movie: MovieSearchResult;
}

const MovieCard = ({ movie }: MovieCardProps) => {
  const dispatch = useAppDispatch();
  const isFavorite = useAppSelector(selectIsFavorite(movie.imdbID));

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault(); // Чтобы не срабатывал переход по ссылке
    dispatch(toggleFavorite(movie));
  };

  // Заглушка, если нет постера
  const posterSrc =
    movie.Poster !== "N/A"
      ? movie.Poster
      : "https://via.placeholder.com/150x225?text=No+Poster";

  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "10px",
        borderRadius: "8px",
        width: "200px",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Link
        to={`/movie/${movie.imdbID}`}
        style={{ textDecoration: "none", color: "inherit" }}
      >
        <img
          src={posterSrc}
          alt={movie.Title}
          style={{
            width: "100%",
            height: "300px",
            objectFit: "cover",
            borderRadius: "4px",
          }}
        />
        <h3 style={{ fontSize: "16px", margin: "10px 0 5px" }}>
          {movie.Title}
        </h3>
        <p style={{ margin: 0, color: "#666" }}>
          {movie.Year} • {movie.Type}
        </p>
      </Link>
      <button
        onClick={handleToggleFavorite}
        style={{
          marginTop: "auto",
          padding: "8px",
          cursor: "pointer",
          backgroundColor: isFavorite ? "#ff4d4f" : "#1890ff",
          color: "white",
          border: "none",
          borderRadius: "4px",
        }}
      >
        {isFavorite ? "Удалить из избранного" : "В избранное"}
      </button>
    </div>
  );
};

export default MovieCard;
