import { IoCloseSharp } from "react-icons/io5";
import { RiDeleteBin6Fill } from "react-icons/ri";
import { PiEmptyBold } from "react-icons/pi";
import { FaBookmark } from "react-icons/fa";
import { FaStar } from "react-icons/fa6";
import { toast } from "react-toastify";

const WatchlistModal = ({
  watchlistMovies,
  setWatchlistMovies,
  setIsOpenWatchlist,
}) => {
  const closeWatchlistModal = () => {
    setIsOpenWatchlist(false);
  };

  const removeFromWatchlist = (id) => {
    toast.error("Removed from watchlist.");
    const updatedWatchlist = watchlistMovies.filter((movie) => {
      return movie.id !== id;
    });

    setWatchlistMovies(updatedWatchlist);
    localStorage.setItem("stored", JSON.stringify(updatedWatchlist));
  };

  if (watchlistMovies.length !== 0) {
    return (
      <div className="watchlist-modal">
        <IoCloseSharp
          className="watchlist-close-btn"
          onClick={closeWatchlistModal}
        />
        <div className="watchlist-container">
          <div className="watchlist-heading">
            <FaBookmark className="watchlist-heading-icon"></FaBookmark>
            <p className="watchlist-title">My Watchlist</p>
            <p className="watchlist-text">{watchlistMovies.length} movies</p>
          </div>
          <div className="watchlist-movies-cards">
            {watchlistMovies.map((movie) => {
              const { id, title, year, rating, posterPath } = movie;

              return (
                <div className="watchlist-card" key={id}>
                  <img
                    src={posterPath}
                    alt={title}
                    className="watchlist-poster"
                  />
                  <div className="watchlist-info">
                    <p className="watchlist-movie-title">{title}</p>
                    <div className="watchlist-movie-info">
                      <p className="watchlist-year">{year}</p>
                      <p className="watchlist-rating">
                        <FaStar />
                        {Number(rating.toFixed(1))}
                      </p>
                    </div>
                    <RiDeleteBin6Fill
                      className="watchlist-delete-btn"
                      onClick={() => {
                        removeFromWatchlist(id);
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="watchlist-modal watchlist-empty-modal">
      <IoCloseSharp
        className="watchlist-close-btn"
        onClick={closeWatchlistModal}
      />
      <div className="watchlist-container watchlist-empty-container">
        <div className="watchlist-heading watchlist-empty-heading">
          <PiEmptyBold className="watchlist-heading-icon" />
          <p className="watchlist-title">No Movies Yet</p>
          <p className="watchlist-text">
            Looks like you haven't added any movies to your watchlist so far.
          </p>
        </div>
      </div>
    </div>
  );
};
export default WatchlistModal;
