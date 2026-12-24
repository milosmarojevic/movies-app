export const BASE_URL = "https://api.themoviedb.org/3";
export const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/";
export const API_KEY = "6adf150273aef03a541aeff877405bf0";
export const trendingMoviesURL = `/trending/movie/week?api_key=${API_KEY}`;
export const popularMoviesURL = `/movie/popular?api_key=${API_KEY}`;
export const topRatedMoviesURL = `/movie/top_rated?api_key=${API_KEY}`;
export const LANGUAGES = {
  en: "English",
  fr: "French",
  de: "German",
  es: "Spanish",
  it: "Italian",
  ja: "Japanese",
  ko: "Korean",
  zh: "Chinese",
  ru: "Russian",
  sr: "Serbian",
  hr: "Croatian",
  bs: "Bosnian",
  pt: "Portuguese",
  nl: "Dutch",
  pl: "Polish",
  ar: "Arabic",
  hi: "Hindi",
  tr: "Turkish",
  sv: "Swedish",
  da: "Danish",
  no: "Norwegian",
  fi: "Finnish",
  uk: "Ukrainian",
  el: "Greek",
  cs: "Czech",
  ro: "Romanian",
  hu: "Hungarian",
};

export const getWatchlistMovieData = async (
  id,
  watchlistMovies,
  setWatchlistMovies,
) => {
  const watchlistRes = await fetch(
    `${BASE_URL}/movie/${id}?api_key=${API_KEY}&append_to_response=credits,videos`,
  );
  const watchlistData = await watchlistRes.json();

  const addedMovie = {
    id: watchlistData.id,
    posterPath: `${IMAGE_BASE_URL}w500${watchlistData.poster_path}`,
    title: watchlistData.title,
    year: new Date(watchlistData.release_date).getFullYear(),
    rating: watchlistData.vote_average,
  };
  if (
    !watchlistMovies.find((movie) => {
      return movie.id === addedMovie.id;
    })
  ) {
    setWatchlistMovies([...watchlistMovies, addedMovie]);
    localStorage.setItem(
      "stored",
      JSON.stringify([...watchlistMovies, addedMovie]),
    );
  }
};
