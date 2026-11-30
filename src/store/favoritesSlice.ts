import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { MovieSearchResult } from "../types";

// Загружаем начальное состояние из localStorage
const loadFavoritesFromStorage = (): MovieSearchResult[] => {
  try {
    const serializedState = localStorage.getItem("favorites");
    if (serializedState === null) return [];
    return JSON.parse(serializedState);
  } catch (err) {
    console.error("Ошибка загрузки избранного из localStorage:", err);
    return [];
  }
};

interface FavoritesState {
  items: MovieSearchResult[];
}

const initialState: FavoritesState = {
  items: loadFavoritesFromStorage(),
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    toggleFavorite: (state, action: PayloadAction<MovieSearchResult>) => {
      const movie = action.payload;
      const existingIndex = state.items.findIndex(
        (item) => item.imdbID === movie.imdbID,
      );

      if (existingIndex >= 0) {
        // Удаляем, если уже есть
        state.items.splice(existingIndex, 1);
      } else {
        // Добавляем, если нет
        state.items.push(movie);
      }

      // Синхронизация с localStorage
      localStorage.setItem("favorites", JSON.stringify(state.items));
    },
    removeFavorite: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(
        (item) => item.imdbID !== action.payload,
      );
      localStorage.setItem("favorites", JSON.stringify(state.items));
    },
  },
});

export const { toggleFavorite, removeFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;
