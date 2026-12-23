import { useState } from "react";
import { featuredMovies } from "../data";
import { IMAGE_BASE_URL } from "../data";
import { FaStar } from "react-icons/fa6";
import { MdExpandMore } from "react-icons/md";
import { CgSpinner } from "react-icons/cg";
import { BiError } from "react-icons/bi";

const SearchPopUp = ({
  searchData,
  isLoading,
  isError,
  setIsOpenModal,
  setMovieId,
}) => {
  if (isLoading) {
    return (
      <div className="search-pop-up search-loading-pop-up">
        <CgSpinner className="loading-spinner search-pop-up-icon"></CgSpinner>
      </div>
    );
  }
  if (isError) {
    return (
      <div className="search-pop-up search-error-pop-up">
        <BiError className="search-pop-up-icon error-icon" />
        <p className="search-error-text">
          Something went wrong! Couldn't find any movies.
        </p>
      </div>
    );
  }

  return (
    <div className="search-pop-up">
      {searchData.results.slice(0, 6).map((movie) => {
        const { id, title, release_date, vote_average, poster_path } = movie;
        return (
          <div
            className="search-card"
            key={id}
            onClick={() => {
              setMovieId(id);
              setIsOpenModal(true);
            }}>
            <img
              className="search-poster"
              src={`${IMAGE_BASE_URL}w500${poster_path}`}
              alt=""
            />
            <div className="search-info">
              <p className="search-movie-title">
                {title.substring(0, 14)}
                {title.length > 14 ? "..." : ""}
              </p>
              <div className="search-movie-info">
                <p className="search-year">
                  {new Date(release_date).getFullYear()}
                </p>
                <p className="search-rating">
                  {Number(vote_average.toFixed(1))}
                  <FaStar />
                </p>
              </div>
            </div>
            <MdExpandMore className="search-reveal-btn" />
          </div>
        );
      })}
    </div>
  );
};
export default SearchPopUp;
