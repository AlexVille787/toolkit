import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { fetchMovies, fetchMovieDetails } from "./api";
import { MovieSearchResult, MovieDetails, LoadingStatus } from "../types";

interface MoviesState {
  searchResults: MovieSearchResult[];
  totalResults: number;
  searchStatus: LoadingStatus;
  searchError: string | null;
  currentQuery: string;

  movieDetails: MovieDetails | null;
  detailsStatus: LoadingStatus;
  detailsError: string | null;
}

const initialState: MoviesState = {
  searchResults: [],
  totalResults: 0,
  searchStatus: "idle",
  searchError: null,
  currentQuery: "",
  movieDetails: null,
  detailsStatus: "idle",
  detailsError: null,
};

// Thunk для поиска
export const searchMovies = createAsyncThunk(
  "movies/searchMovies",
  async (
    { query, page = 1 }: { query: string; page?: number },
    { rejectWithValue },
  ) => {
    try {
      const data = await fetchMovies(query, page);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  },
);

// Thunk для получения деталей
export const getMovieDetails = createAsyncThunk(
  "movies/getMovieDetails",
  async (id: string, { rejectWithValue }) => {
    try {
      const data = await fetchMovieDetails(id);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  },
);

const moviesSlice = createSlice({
  name: "movies",
  initialState,
  reducers: {
    clearSearchResults: (state) => {
      state.searchResults = [];
      state.searchError = null;
      state.searchStatus = "idle";
      state.currentQuery = "";
    },
  },
  extraReducers: (builder) => {
    builder
      // Поиск
      .addCase(searchMovies.pending, (state) => {
        state.searchStatus = "loading";
        state.searchError = null;
      })
      .addCase(searchMovies.fulfilled, (state, action: PayloadAction<any>) => {
        state.searchStatus = "succeeded";
        state.searchResults = action.payload.Search || [];
        state.totalResults = parseInt(action.payload.totalResults || "0", 10);
      })
      .addCase(searchMovies.rejected, (state, action) => {
        state.searchStatus = "failed";
        state.searchError =
          (action.payload as string) || "Произошла ошибка при поиске";
        state.searchResults = [];
        state.totalResults = 0;
      })
      // Детали
      .addCase(getMovieDetails.pending, (state) => {
        state.detailsStatus = "loading";
        state.detailsError = null;
        state.movieDetails = null; // Сбрасываем предыдущие данные
      })
      .addCase(
        getMovieDetails.fulfilled,
        (state, action: PayloadAction<MovieDetails>) => {
          state.detailsStatus = "succeeded";
          state.movieDetails = action.payload;
        },
      )
      .addCase(getMovieDetails.rejected, (state, action) => {
        state.detailsStatus = "failed";
        state.detailsError =
          (action.payload as string) || "Произошла ошибка при загрузке деталей";
      });
  },
});

export const { clearSearchResults } = moviesSlice.actions;
export default moviesSlice.reducer;
