import { RootState } from "./store";
import { MovieSearchResult } from "../types";

export const selectSearchResults = (state: RootState) =>
  state.movies.searchResults;
export const selectSearchStatus = (state: RootState) =>
  state.movies.searchStatus;
export const selectSearchError = (state: RootState) => state.movies.searchError;

export const selectMovieDetails = (state: RootState) =>
  state.movies.movieDetails;
export const selectDetailsStatus = (state: RootState) =>
  state.movies.detailsStatus;
export const selectDetailsError = (state: RootState) =>
  state.movies.detailsError;

export const selectFavorites = (state: RootState) => state.favorites.items;

// Селектор: проверка, в избранном ли фильм (по ID)
export const selectIsFavorite = (id: string) => (state: RootState) =>
  state.favorites.items.some((movie) => movie.imdbID === id);
