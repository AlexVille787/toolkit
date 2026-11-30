import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { getMovieDetails } from "../store/moviesSlice";
import { toggleFavorite } from "../store/favoritesSlice";
import {
  selectMovieDetails,
  selectDetailsStatus,
  selectDetailsError,
  selectIsFavorite,
} from "../store/selectors";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

const MovieDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const movie = useAppSelector(selectMovieDetails);
  const status = useAppSelector(selectDetailsStatus);
  const error = useAppSelector(selectDetailsError);

  const isFavorite = useAppSelector(
    movie ? selectIsFavorite(movie.imdbID) : () => false,
  );

  useEffect(() => {
    if (id) {
      dispatch(getMovieDetails(id));
    }
  }, [id, dispatch]);

  const handleToggleFavorite = () => {
    if (movie) {
      dispatch(
        toggleFavorite({
          imdbID: movie.imdbID,
          Title: movie.Title,
          Year: movie.Year,
          Type: movie.Type,
          Poster: movie.Poster,
        }),
      );
    }
  };

  if (status === "loading")
    return <Loader text="Загружаем информацию о фильме..." />;
  if (status === "failed")
    return <ErrorMessage message={error || "Ошибка загрузки"} />;
  if (!movie) return null;

  const posterSrc =
    movie.Poster !== "N/A"
      ? movie.Poster
      : "https://via.placeholder.com/300x450?text=No+Poster";

  return (
    <div style={{ padding: "20px" }}>
      <button
        onClick={() => navigate(-1)}
        style={{ marginBottom: "20px", cursor: "pointer" }}
      >
        &larr; Назад
      </button>

      <div style={{ display: "flex", gap: "30px", flexWrap: "wrap" }}>
        <img
          src={posterSrc}
          alt={movie.Title}
          style={{ width: "300px", borderRadius: "8px", objectFit: "cover" }}
        />

        <div style={{ flex: 1, minWidth: "300px" }}>
          <h1 style={{ marginTop: 0 }}>
            {movie.Title} ({movie.Year})
          </h1>

          <button
            onClick={handleToggleFavorite}
            style={{
              padding: "10px 20px",
              cursor: "pointer",
              backgroundColor: isFavorite ? "#ff4d4f" : "#1890ff",
              color: "white",
              border: "none",
              borderRadius: "4px",
              marginBottom: "20px",
            }}
          >
            {isFavorite ? "Удалить из избранного" : "Добавить в избранное"}
          </button>

          <p>
            <strong>Тип:</strong> {movie.Type}
          </p>
          <p>
            <strong>Жанр:</strong> {movie.Genre}
          </p>
          <p>
            <strong>Продолжительность:</strong> {movie.Runtime}
          </p>
          <p>
            <strong>Режиссер:</strong> {movie.Director}
          </p>
          <p>
            <strong>Актеры:</strong> {movie.Actors}
          </p>
          <p>
            <strong>Рейтинг IMDb:</strong> ⭐ {movie.imdbRating}
          </p>
          <p>
            <strong>Сюжет:</strong> {movie.Plot}
          </p>
          <p>
            <strong>Награды:</strong> {movie.Awards}
          </p>
        </div>
      </div>
    </div>
  );
};

export default MovieDetailsPage;
