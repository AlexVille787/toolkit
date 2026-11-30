const API_KEY = "64405bd2"; // Используем один из твоих ключей
const BASE_URL = "https://www.omdbapi.com/";

export const fetchMovies = async (searchTerm: string, page: number = 1) => {
  const response = await fetch(
    `${BASE_URL}?apikey=${API_KEY}&s=${searchTerm}&page=${page}`,
  );
  if (!response.ok) {
    throw new Error("Ошибка сети");
  }
  const data = await response.json();
  if (data.Response === "False") {
    throw new Error(data.Error || "Фильмы не найдены");
  }
  return data;
};

export const fetchMovieDetails = async (id: string) => {
  const response = await fetch(
    `${BASE_URL}?apikey=${API_KEY}&i=${id}&plot=full`,
  );
  if (!response.ok) {
    throw new Error("Ошибка сети");
  }
  const data = await response.json();
  if (data.Response === "False") {
    throw new Error(data.Error || "Фильм не найден");
  }
  return data;
};
