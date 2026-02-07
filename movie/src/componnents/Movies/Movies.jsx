import React, { useEffect, useState } from "react";
import axios from "axios";
import { ClimbingBoxLoader } from "react-spinners";
import Slider from "react-slick";
import { Link } from "react-router-dom";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./Movies.css";

export default function Movies({ searchTerm }) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchResults, setSearchResults] = useState([]);

  // جلب الأفلام
  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const { data } = await axios.get(
          "https://api.themoviedb.org/3/movie/popular?api_key=00c5b7e66df84ff7f49aeffc489707c2&language=en-US"
        );
        setMovies(data.results);
        setLoading(false);
      } catch (error) {
        console.log(error);
        setLoading(false);
      }
    };
    fetchMovies();
  }, []);

  // البحث
  useEffect(() => {
    const fetchSearch = async () => {
      if (!searchTerm) {
        setSearchResults([]);
        return;
      }
      try {
        const { data } = await axios.get(
          "https://api.themoviedb.org/3/search/movie",
          { params: { api_key: "00c5b7e66df84ff7f49aeffc489707c2", query: searchTerm } }
        );
        setSearchResults(data.results);
      } catch (error) {
        console.log(error);
      }
    };
    fetchSearch();
  }, [searchTerm]);

  if (loading) {
    return (
      <div className="bg-dark min-vh-100 d-flex justify-content-center align-items-center">
        <ClimbingBoxLoader color="#fff" />
      </div>
    );
  }

  const sliderSettings = {
    dots: false,
    arrows: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    speed: 800,
    slidesToShow: 7,
    slidesToScroll: 7,
    pauseOnHover: true,
    responsive: [
      { breakpoint: 1200, settings: { slidesToShow: 4 } },
      { breakpoint: 992, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 576, settings: { slidesToShow: 1 } },
    ],
  };

  const getRateColor = (rate) => {
    if (rate >= 7) return "rate-high";
    if (rate >= 5) return "rate-medium";
    return "rate-low";
  };

  // لو فيه searchTerm نعرض نتائج البحث فقط
  const displayMovies = searchTerm ? searchResults : movies;

  return (
    <div className="bg-dark text-white min-vh-100 p-4">
      <div className="container">
        {searchTerm ? (
          <h2 className="mb-4">🔍 Search Results for "{searchTerm}"</h2>
        ) : (
          <h2 className="mb-4">🔥 Popular Movies</h2>
        )}

        {!searchTerm && (
          <Slider {...sliderSettings}>
            {movies.slice(0, 8).map((movie) => (
              <Link to={`/movie/${movie.id}`} key={movie.id}>
                <img
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  className="w-100 rounded"
                  alt={movie.title}
                />
              </Link>
            ))}
          </Slider>
        )}

        <div className="row g-4 mt-5">
          {displayMovies.length > 0 ? (
            displayMovies.map((movie) => (
              <div className="col-md-3 col-sm-6 col-12" key={movie.id}>
                <Link to={`/movie/${movie.id}`} className="text-decoration-none text-white">
                  <div className="movie-card">
                    <div className="card-img-wrapper">
                      <img
                        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                        alt={movie.title}
                      />
                      <div className="play-icon">▶</div>
                      <div className={`rate-badge ${getRateColor(movie.vote_average)}`}>
                        ⭐ {movie.vote_average.toFixed(1)}
                      </div>
                      <div className="overlay">
                        <h6>{movie.title}</h6>
                        <span>⭐ {movie.vote_average.toFixed(1)}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            ))
          ) : (
            <p className="text-center mt-3">No results found.</p>
          )}
        </div>
      </div>
    </div>
  );
}
