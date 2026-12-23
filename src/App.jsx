import "./App.css";
import "./queries.css";
import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MovieShowcase from "./components/MovieShowcase";
import MovieModal from "./components/MovieModal";
import { FaArrowTrendUp } from "react-icons/fa6";
import { FaFireFlameCurved } from "react-icons/fa6";
import { IoDiamond } from "react-icons/io5";
import Footer from "./components/Footer";
import { useState, useEffect } from "react";
import WatchlistModal from "./components/WatchlistModal";
import { ToastContainer } from "react-toastify";

import {
  BASE_URL,
  trendingMoviesURL,
  popularMoviesURL,
  topRatedMoviesURL,
} from "./data";

function App() {
  const [isOpenModal, setIsOpenModal] = useState(false);
  const [modalData, setModalData] = useState({
    backdrop: "",
    title: "",
    year: "",
    category: "",
    duration: "",
    rating: "",
    numberRated: "",
    overview: "",
    director: "",
    language: "",
    status: "",
    cast: [],
    video: "",
  });
  const [isOpenWatchlist, setIsOpenWatchlist] = useState(false);
  const [movieInput, setMovieInput] = useState("");
  const [searchData, setSearchData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [heroMovies, setHeroMovies] = useState([]);
  const [popularMovies, setPopularMovies] = useState([]);
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [topRatedMovies, setTopRatedMovies] = useState([]);
  const [movieId, setMovieId] = useState(-1);

  const storedMovies = localStorage.getItem("stored")
    ? JSON.parse(localStorage.getItem("stored"))
    : [];

  const [watchlistMovies, setWatchlistMovies] = useState(storedMovies);

  useEffect(() => {
    const renderData = async () => {
      const [resTrending, resPopular, resTopRated] = await Promise.all([
        fetch(`${BASE_URL}${trendingMoviesURL}`),
        fetch(`${BASE_URL}${popularMoviesURL}`),
        fetch(`${BASE_URL}${topRatedMoviesURL}`),
      ]);

      const [trendingData, popularData, topRatedData] = await Promise.all([
        resTrending.json(),
        resPopular.json(),
        resTopRated.json(),
      ]);

      setHeroMovies(trendingData.results.slice(0, 4));
      setTrendingMovies(trendingData.results);
      setPopularMovies(popularData.results);
      setTopRatedMovies(topRatedData.results);
    };

    renderData();
  }, []);

  return (
    <React.Fragment>
      <Navbar
        setIsOpenWatchlist={setIsOpenWatchlist}
        searchData={searchData}
        setSearchData={setSearchData}
        setIsLoading={setIsLoading}
        setIsError={setIsError}
        movieInput={movieInput}
        setMovieInput={setMovieInput}
      />
      <Hero
        searchData={searchData}
        isLoading={isLoading}
        isError={isError}
        movieInput={movieInput}
        heroMovies={heroMovies}
        setIsOpenModal={setIsOpenModal}
        modalData={modalData}
        setModalData={setModalData}
        setMovieId={setMovieId}
        setWatchlistMovies={setWatchlistMovies}
        watchlistMovies={watchlistMovies}
      />
      <MovieShowcase
        data={trendingMovies}
        title={"Trending Movies"}
        subtitle={"Discover what's trending right now."}
        id={"trending"}
        setIsOpenModal={setIsOpenModal}
        setMovieId={setMovieId}>
        <FaArrowTrendUp />
      </MovieShowcase>
      <MovieShowcase
        data={popularMovies}
        title={"Popular Movies"}
        subtitle={"See the most popular movies."}
        id={"popular"}
        setIsOpenModal={setIsOpenModal}
        setMovieId={setMovieId}>
        <FaFireFlameCurved />
      </MovieShowcase>
      <MovieShowcase
        data={topRatedMovies}
        title={"Top Rated Movies"}
        subtitle={"Best rated movies of all time."}
        id={"top-rated"}
        addition={"top-rated-title"}
        setIsOpenModal={setIsOpenModal}
        setMovieId={setMovieId}>
        <IoDiamond />
      </MovieShowcase>
      <Footer />
      {isOpenModal && (
        <MovieModal
          setIsOpenModal={setIsOpenModal}
          modalData={modalData}
          setModalData={setModalData}
          movieId={movieId}
          watchlistMovies={watchlistMovies}
          setWatchlistMovies={setWatchlistMovies}
        />
      )}
      {isOpenWatchlist && (
        <WatchlistModal
          setIsOpenWatchlist={setIsOpenWatchlist}
          watchlistMovies={watchlistMovies}
          setWatchlistMovies={setWatchlistMovies}
        />
      )}
      <ToastContainer
        position="top-center"
        autoClose={1500}
        theme="dark"
        toastStyle={{ width: "25rem" }}
      />
    </React.Fragment>
  );
}

export default App;
