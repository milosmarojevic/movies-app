import { useEffect, useRef } from "react";
import {
  IMAGE_BASE_URL,
  BASE_URL,
  API_KEY,
  LANGUAGES,
  getWatchlistMovieData,
} from "../data";
import { FaStar } from "react-icons/fa6";
import { FaPlay } from "react-icons/fa";
import { FaPlus } from "react-icons/fa6";
import { BiSolidCameraMovie } from "react-icons/bi";
import { TbWorld } from "react-icons/tb";
import { FaServicestack } from "react-icons/fa6";
import { IoCloseSharp } from "react-icons/io5";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa6";
import { toast } from "react-toastify";

const MovieModal = ({
  setIsOpenModal,
  modalData,
  setModalData,
  movieId,
  watchlistMovies,
  setWatchlistMovies,
}) => {
  const castContainer = useRef(null);

  const handleLeft = () => {
    castContainer.current.scrollBy({
      left: -castContainer.current.clientWidth,
      behavior: "smooth",
    });
  };

  const handleRight = () => {
    castContainer.current.scrollBy({
      left: castContainer.current.clientWidth,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    if (movieId === -1) return;
    const handleModal = async () => {
      const modalResponse = await fetch(
        `${BASE_URL}/movie/${movieId}?api_key=${API_KEY}&append_to_response=credits,videos`,
      );

      const modalMovie = await modalResponse.json();

      setModalData({
        backdrop_path: `${IMAGE_BASE_URL}w1280${modalMovie.backdrop_path}`,
        title: `${modalMovie.title}`,
        year: `${new Date(modalMovie.release_date).getFullYear()}`,
        category: `${modalMovie?.genres
          ?.slice(0, 2)
          ?.map((genre) => genre.name)
          .join("/")}`,
        duration: `${(modalMovie.runtime / 60).toFixed(0)}h ${modalMovie.runtime % 60 !== 0 ? (modalMovie.runtime % 60) + "m" : ""}`,
        rating: `${modalMovie.vote_average}`,
        numberRated: `${modalMovie.vote_count}`,
        overview: `${modalMovie.overview}`,
        director: `${
          modalMovie?.credits?.crew.find((member) => {
            return member.known_for_department === "Directing";
          })?.name
        }`,
        language: `${LANGUAGES[modalMovie.original_language]}`,
        status: `${modalMovie.status}`,
        cast: modalMovie?.credits?.cast?.slice(0, 10).map((actor) => {
          return {
            id: actor.id,
            name: actor.name,
            character: `${actor.character.includes("/") ? actor.character.slice(0, actor.character.indexOf("/")) : actor.character}`,
            profile_path: `${IMAGE_BASE_URL}w500${actor.profile_path}`,
          };
        }),

        video: `https://www.youtube.com/watch?v=${
          modalMovie?.videos?.results?.find((video) => {
            return video.type === "Trailer" && video.site === "YouTube";
          })?.key
        }`,
      });
    };
    handleModal();
  }, [movieId]);

  const handleWatchlist = (id) => {
    toast.success("Added to watchlist!");
    getWatchlistMovieData(id, watchlistMovies, setWatchlistMovies);
  };

  return (
    <div className="modal-window">
      <div className="modal-container">
        <IoCloseSharp
          className="modal-close-btn"
          onClick={() => {
            setIsOpenModal(false);
          }}
        />
        <div className="modal-first-part">
          <div
            className="modal-image-part"
            style={{
              backgroundImage: `linear-gradient( to bottom,
rgba(0, 0, 0, 0.95) -15%,
rgba(0, 0, 0, 0.90) 0%,
rgba(0, 0, 0, 0.80) 10%,
rgba(0, 0, 0, 0.65) 20%,
rgba(0, 0, 0, 0.45) 30%,
rgba(0, 0, 0, 0.25) 40%,
rgba(0, 0, 0, 0.10) 45%,
transparent 50%
    ), linear-gradient(
              to top,
               rgba(0, 0, 0) -10%,
              rgba(0, 0, 0, 0.95) 0%,
              rgba(0, 0, 0, 0.75) 25%,
              rgba(0, 0, 0, 0.45) 45%,
              rgba(0, 0, 0, 0.15) 65%,
              transparent 80%
              ),url(${modalData.backdrop_path})`,
            }}>
            <div className="modal-title-metrics-part">
              <p className="modal-title">
                {modalData.title.length > 24
                  ? modalData.title.substring(0, 24) + "..."
                  : modalData.title}
              </p>
              <div className="modal-metrics">
                <span className="modal-year">{modalData.year}</span>•
                <span className="modal-genre">{modalData.category}</span>•
                <span className="modal-duration">{modalData.duration}</span>
              </div>
            </div>
          </div>
          <div className="rating-description-btns">
            <div className="modal-rating-description">
              <div className="modal-rating">
                <div className="star-number">
                  <FaStar />
                  <span className="rating-number">
                    {Number.isInteger(modalData.rating)
                      ? modalData.rating
                      : Number(modalData.rating).toFixed(1)}
                  </span>
                </div>
                <span className="ratings-count">({modalData.numberRated})</span>
              </div>
              <p className="modal-description">
                {modalData.overview.substring(
                  0,
                  modalData.overview.substring(0, 300).lastIndexOf(".") + 1,
                )}
              </p>
            </div>
            <div className="btns-info-part">
              <div className="modal-btns">
                <a
                  href={modalData.video}
                  target="_blank"
                  className="modal-btn-watch modal-btn">
                  <FaPlay /> Watch Trailer
                </a>
                <button
                  className="modal-btn"
                  onClick={() => {
                    handleWatchlist(movieId);
                  }}>
                  <FaPlus /> Add to Watchlist
                </button>
              </div>
              <div className="modal-additional-info">
                <div className="additional-info">
                  <BiSolidCameraMovie />
                  <div className="info-part">
                    <p className="info-upper">Director</p>
                    <p className="info-lower">{modalData.director}</p>
                  </div>
                </div>
                <div className="additional-info">
                  <TbWorld />
                  <div className="info-part">
                    <p className="info-upper">Language</p>
                    <p className="info-lower">{modalData.language}</p>
                  </div>
                </div>
                <div className="additional-info">
                  <FaServicestack />
                  <div className="info-part">
                    <p className="info-upper">Status</p>
                    <p className="info-lower">{modalData.status}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="modal-cast">
          <button
            className="scroll-btn cast-btn cast-btn-left"
            onClick={handleLeft}>
            <FaAngleLeft />
          </button>
          <button
            className="scroll-btn cast-btn cast-btn-right"
            onClick={handleRight}>
            <FaAngleRight />
          </button>
          <p className="modal-cast-title">Cast</p>
          <div className="modal-cast-container" ref={castContainer}>
            {modalData.cast.map((actor) => {
              const { id, name, character, profile_path } = actor;
              return (
                <div
                  key={id}
                  className="modal-actor-card"
                  style={{
                    backgroundImage: `linear-gradient(to top,
      rgba(0, 0, 0, 0.95) 0%,
      rgba(0, 0, 0, 0.75) 25%,
      rgba(0, 0, 0, 0.45) 45%,
      rgba(0, 0, 0, 0.15) 65%,
      transparent 80%
    ),url(${profile_path})`,
                  }}>
                  <div className="actor-info">
                    <p className="actor-card-name">{name}</p>
                    <p className="actor-card-role">{character}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
export default MovieModal;
