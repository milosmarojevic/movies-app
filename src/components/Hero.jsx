import { FaStar } from "react-icons/fa6";
import { FaCirclePlay } from "react-icons/fa6";
import { FaBookmark } from "react-icons/fa";
import MovieCarousel from "./MovieCarousel";
import { PiShootingStarFill } from "react-icons/pi";
import {
  BASE_URL,
  API_KEY,
  IMAGE_BASE_URL,
  getWatchlistMovieData,
} from "../data";
import { useState, useEffect } from "react";
import SearchPopUp from "./SearchPopUp";
import { toast } from "react-toastify";

const Hero = ({
  searchData,
  isLoading,
  isError,
  movieInput,
  heroMovies,
  setIsOpenModal,
  setMovieId,
  watchlistMovies,
  setWatchlistMovies,
}) => {
  const [activeMovie, setActiveMovie] = useState(0);

  const openTrailer = (id) => {
    const getVideoLink = async () => {
      const res = await fetch(
        `${BASE_URL}/movie/${id}?api_key=${API_KEY}&append_to_response=credits,videos`,
      );
      const data = await res.json();
      const videoLink = `https://www.youtube.com/watch?v=${
        data?.videos?.results?.find((video) => {
          return video.type === "Trailer" && video.site === "YouTube";
        })?.key
      }`;
      window.open(videoLink, "_blank");
    };

    getVideoLink();
  };

  const handleWatchlist = (id) => {
    toast.success("Added to watchlist!");
    getWatchlistMovieData(id, watchlistMovies, setWatchlistMovies);
  };

  useEffect(() => {
    const trendingTimeout = setTimeout(() => {
      activeMovie === heroMovies.length - 1
        ? setActiveMovie(0)
        : setActiveMovie(activeMovie + 1);
    }, 4000);

    return () => {
      clearTimeout(trendingTimeout);
    };
  }, [activeMovie]);

  return (
    <div className="hero-section " id="home">
      <div className="hero-movie-featured-container">
        {heroMovies.map((movie, i) => {
          const {
            id,
            title,
            overview,
            backdrop_path,
            release_date,
            vote_average,
          } = movie;

          return (
            <div
              key={id}
              className={
                i === activeMovie
                  ? "featured-movie featured-movie-active"
                  : "featured-movie"
              }
              style={{
                backgroundImage: ` linear-gradient(
      to bottom,
      rgba(0, 0, 0, 0.95) -15%,
       rgba(0, 0, 0, 0.85) 0%,
      rgba(0, 0, 0, 0.8) 15%,
      rgba(0, 0, 0, 0.5) 30%,
      rgba(0, 0, 0, 0.2) 45%,
      transparent 55%
    ),
    linear-gradient(
      to top,
      rgba(0, 0, 0, 0.95) 0%,
      rgba(0, 0, 0, 0.75) 25%,
      rgba(0, 0, 0, 0.45) 45%,
      rgba(0, 0, 0, 0.15) 65%,
      transparent 80%
    ),url(${IMAGE_BASE_URL}w1280${backdrop_path})`,
              }}>
              <div className="hero-movie-text">
                <div className="hero-movie-metrics">
                  <span className="hero-movie-featured-span">featured</span>
                  <span className="hero-movie-rating">
                    <FaStar /> {Number(vote_average.toFixed(1))}
                  </span>
                  <span className="hero-movie-year">
                    {new Date(release_date).getFullYear()}
                  </span>
                </div>
                <p className="hero-movie-title">
                  {title.length > 25
                    ? title
                        .toLowerCase()
                        .substring(0, title.substring(0, 25).lastIndexOf(" ")) +
                      "..."
                    : title.toLowerCase()}
                </p>
                <p className="hero-movie-description">
                  {overview.substring(
                    0,
                    overview.substring(0, 100).lastIndexOf(" "),
                  )}
                  ...
                  <a
                    href=""
                    onClick={(e) => {
                      e.preventDefault();
                      setMovieId(id);
                      setIsOpenModal(true);
                    }}>
                    <br></br>
                    {`
                     Read More
                    `}
                  </a>
                </p>
                <div className="hero-cta-btns">
                  <button
                    className=" cta-btn-primary"
                    onClick={() => {
                      openTrailer(id);
                    }}>
                    <FaCirclePlay /> Watch Trailer
                  </button>
                  <button
                    className="watchlist-btn"
                    onClick={() => {
                      handleWatchlist(id);
                    }}>
                    <FaBookmark />
                  </button>
                </div>
              </div>
            </div>
          );
        })}

        <div className="dots">
          {heroMovies.map((movie, i) => {
            return (
              <span
                key={movie.id}
                className={i === activeMovie ? "dot active-dot" : "dot"}></span>
            );
          })}
        </div>
      </div>
      <div className="featured-carousel-part carousel-part container">
        <p className="carousel-title">
          <PiShootingStarFill /> Featured Movies
        </p>
        <MovieCarousel
          receivedMovies={heroMovies}
          type="featured-carousel"
          activeMovie={activeMovie}
          setIsOpenModal={setIsOpenModal}
          setMovieId={setMovieId}
        />
      </div>
      {movieInput !== "" && (
        <SearchPopUp
          setIsOpenModal={setIsOpenModal}
          searchData={searchData}
          isLoading={isLoading}
          isError={isError}
          setMovieId={setMovieId}
        />
      )}
    </div>
  );
};
export default Hero;
