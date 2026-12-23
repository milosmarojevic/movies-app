import { RiMovie2AiFill } from "react-icons/ri";
import { FaBookmark } from "react-icons/fa";
import { useState, useEffect } from "react";
import { BASE_URL, API_KEY } from "../data";

const Navbar = ({
  setIsOpenWatchlist,
  movieInput,
  setMovieInput,
  setSearchData,
  setIsLoading,
  setIsError,
}) => {
  const [isOpenSidebar, setIsOpenSidebar] = useState(false);

  const handleSidebar = () => {
    setIsOpenSidebar(!isOpenSidebar);
  };

  const openWatchlist = () => {
    setIsOpenWatchlist(true);
  };

  const searchMovies = (e) => {
    setMovieInput(e.target.value);
    const getMovies = async () => {
      try {
        setIsLoading(true);
        setIsError(false);
        const response = await fetch(
          `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(movieInput)}`,
        );
        const data = await response.json();
        if (data.total_results === 0) {
          setIsError(true);
        }
        setSearchData(data);
      } catch (error) {
        setIsError(true);
      }
      setIsLoading(false);
    };
    getMovies();
  };

  useEffect(() => {
    const navLinks = document.querySelectorAll(".nav-link");

    const handleClick = (e) => {
      e.preventDefault();

      document
        .querySelector(e.target.closest(".nav-link").getAttribute("href"))
        .scrollIntoView({ behavior: "smooth" });
      const navTimer = setTimeout(() => {
        setIsOpenSidebar(false);
      }, 500);
    };

    navLinks.forEach((link) => {
      link.addEventListener("click", handleClick);
    });

    return () => {
      navLinks.forEach((link) => {
        link.removeEventListener("click", handleClick);
      });
    };
  }, []);

  return (
    <div className="navbar">
      <div className="logo">
        <RiMovie2AiFill className="icon logo-icon" />
        <p className="logo-text">
          Movies<span>M</span>
        </p>
      </div>
      <div className={isOpenSidebar ? "nav-links" : "nav-links closed"}>
        <a href="#home" className="nav-link">
          Home
        </a>
        <a href="#trending" className="nav-link">
          Trending
        </a>
        <a href="#popular" className="nav-link">
          Popular
        </a>
        <a href="#top-rated" className="nav-link">
          Top Rated
        </a>
      </div>
      <div className="form-and-menu">
        {" "}
        <form action="" className="search-form">
          <input
            value={movieInput}
            type="text"
            className="input-field"
            placeholder="Search movies..."
            onChange={searchMovies}
          />
        </form>
        <FaBookmark className="watchlist-btn" onClick={openWatchlist} />
        <div className="hamburger-icon" onClick={handleSidebar}>
          <span
            className={
              isOpenSidebar
                ? "hamburger-line line-1-active"
                : "hamburger-line line-1"
            }></span>
          <span
            className="line-2 hamburger-line"
            style={{ opacity: isOpenSidebar ? "0" : "1" }}></span>
          <span
            className={
              isOpenSidebar
                ? "hamburger-line line-3-active"
                : "hamburger-line line-3"
            }></span>
        </div>
      </div>
    </div>
  );
};
export default Navbar;
