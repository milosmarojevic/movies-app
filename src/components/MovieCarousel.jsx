import { BASE_URL } from "../data";
import { IMAGE_BASE_URL } from "../data";
import { FaStar } from "react-icons/fa6";

const MovieCarousel = ({
  receivedMovies,
  type,
  activeMovie,
  setIsOpenModal,
  setMovieId,
}) => {
  return (
    <div className={`movie-carousel ${type}`}>
      {receivedMovies.map((movie, i) => {
        const { id, title, vote_average, poster_path } = movie;
        return (
          <div
            key={id}
            className={
              i === activeMovie
                ? "movie-carousel-card active-carousel-card"
                : "movie-carousel-card"
            }
            style={{
              backgroundImage: ` linear-gradient( to top,
               rgba(0, 0, 0, 0.85) 0%,
               rgba(0, 0, 0, 0.44) 25%,
               rgba(0, 0, 0, 0.24) 40%,
               rgba(0, 0, 0, 0.13) 60%,
                transparent 80%
                ),url(${IMAGE_BASE_URL}w500${poster_path})`,
            }}
            onClick={() => {
              setMovieId(id);
              setIsOpenModal(true);
            }}>
            <div className="carousel-card-text">
              <p
                className="carousel-card-movie-title"
                style={{ textTransform: "capitalize" }}>
                {title.length > 20
                  ? title
                      .replace("The", "")
                      .toLowerCase()
                      .substring(0, title.substring(0, 20).lastIndexOf(" ")) +
                    "..."
                  : title.replace("The", "").toLowerCase()}
              </p>
              <span className="hero-movie-rating carousel-rating">
                <FaStar />{" "}
                {Number.isInteger(vote_average)
                  ? vote_average
                  : vote_average.toFixed(1)}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};
export default MovieCarousel;
