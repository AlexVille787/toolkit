import { useState, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { searchMovies, clearSearchResults } from "../store/moviesSlice";
import { selectSearchStatus } from "../store/selectors";

const SearchForm = () => {
  const [query, setQuery] = useState("");
  const dispatch = useAppDispatch();
  const status = useAppSelector(selectSearchStatus);

  useEffect(() => {
    if (!query.trim()) {
      dispatch(clearSearchResults());
      return;
    }

    const handler = setTimeout(() => {
      dispatch(searchMovies({ query: query.trim() }));
    }, 500);

    return () => {
      clearTimeout(handler);
    };
  }, [query, dispatch]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      dispatch(searchMovies({ query: query.trim() }));
    }
  };

  return (
    <form
      className="search-form"
      onSubmit={handleSubmit}
      style={{ marginBottom: "20px" }}
    >
      <input
        type="text"
        placeholder="Введите название фильма..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ padding: "10px", width: "300px", marginRight: "10px" }}
      />
      <button
        type="submit"
        disabled={status === "loading"}
        style={{ padding: "10px 20px" }}
      >
        {status === "loading" ? "Поиск..." : "Найти"}
      </button>
    </form>
  );
};

export default SearchForm;
