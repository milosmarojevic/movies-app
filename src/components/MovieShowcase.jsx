import { useState, useEffect, useRef } from "react";
import { IMAGE_BASE_URL } from "../data";
import { FaStar } from "react-icons/fa6";
import { FaPlay } from "react-icons/fa";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa6";

const MovieShowcase = ({
  id,
  data,
  title,
  subtitle,
  children,
  addition,
  setIsOpenModal,
  setMovieId,
}) => {
  const showcaseRef = useRef(null);
  const [hoveredMovie, setHoveredMovie] = useState(null);

  const handleLeft = () => {
    showcaseRef.current.scrollBy({
      left: -showcaseRef.current.clientWidth,
      behavior: "smooth",
    });
  };
  const handleRight = () => {
    showcaseRef.current.scrollBy({
      left: showcaseRef.current.clientWidth,
      behavior: "smooth",
    });
  };

  return (
    <div className="movie-showcase container" id={id}>
      <button className="scroll-btn btn-scroll-left" onClick={handleLeft}>
        <FaAngleLeft />
      </button>
      <button className="scroll-btn btn-scroll-right" onClick={handleRight}>
        <FaAngleRight />
      </button>
      <div className="movie-showcase-heading">
        <p className={`movie-showcase-title ${addition}`}>
          {children}
          {title}
        </p>
        <p className="movie-showcase-subtitle">{subtitle}</p>
      </div>
      <div ref={showcaseRef} className="movie-showcase-cards">
        {data.map((movie) => {
          return (
            <div
              key={movie.id}
              className="showcase-card card "
              style={{
                backgroundImage: ` linear-gradient( to top,
               rgba(0, 0, 0, 0.85) -15%,
                rgba(0, 0, 0, 0.65) 0%,
               rgba(0, 0, 0, 0.44) 30%,
               rgba(0, 0, 0, 0.24) 40%,
               rgba(0, 0, 0, 0.13) 50%,
            
                transparent 80%
                    
                ),url(${IMAGE_BASE_URL}w500${movie.poster_path})`,
              }}
              onMouseEnter={(e) => {
                setHoveredMovie(movie.id);
              }}
              onMouseLeave={() => {
                setHoveredMovie(null);
              }}
              onClick={() => {
                setMovieId(movie.id);
                setIsOpenModal(true);
              }}>
              <div className="showcase-card-text">
                <p
                  className="  showcase-card-movie-title"
                  style={{ textTransform: "capitalize" }}>
                  {movie.title.replace("The", "").toLowerCase()}
                </p>
                <span className="showcase-rating">
                  <FaStar /> {Number(movie.vote_average.toFixed(1))}
                </span>
              </div>
              {hoveredMovie === movie.id && (
                <div className="card-overlay">
                  <button className="view-details-btn">
                    <FaPlay /> View Details
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default MovieShowcase;
