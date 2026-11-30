import SearchForm from "../components/SearchForm";
import MovieList from "../components/MovieList";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import { useAppSelector } from "../store/hooks";
import {
  selectSearchStatus,
  selectSearchError,
  selectSearchResults,
} from "../store/selectors";

const HomePage = () => {
  const status = useAppSelector(selectSearchStatus);
  const error = useAppSelector(selectSearchError);
  const movies = useAppSelector(selectSearchResults);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Поиск фильмов</h1>
      <SearchForm />

      {status === "loading" && <Loader text="Ищем фильмы..." />}

      {status === "failed" && error && <ErrorMessage message={error} />}

      {status === "succeeded" && movies.length === 0 && (
        <div style={{ textAlign: "center", marginTop: "40px", color: "#666" }}>
          <h2>Ничего не найдено</h2>
          <p>Попробуйте изменить поисковый запрос.</p>
        </div>
      )}

      {status === "succeeded" && movies.length > 0 && (
        <>
          <p>Найдено фильмов: {movies.length}</p>
          <MovieList />
        </>
      )}
    </div>
  );
};

export default HomePage;
