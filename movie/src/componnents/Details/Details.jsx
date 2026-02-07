import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { ClimbingBoxLoader } from "react-spinners";
import "./Details.css";

export default function Details({ type }) {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [trailer, setTrailer] = useState(null);
  const [cast, setCast] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const itemRes = await axios.get(
          `https://api.themoviedb.org/3/${type}/${id}?api_key=00c5b7e66df84ff7f49aeffc489707c2&language=en-US`
        );

        const videoRes = await axios.get(
          `https://api.themoviedb.org/3/${type}/${id}/videos?api_key=00c5b7e66df84ff7f49aeffc489707c2`
        );

        const creditsRes = await axios.get(
          `https://api.themoviedb.org/3/${type}/${id}/credits?api_key=00c5b7e66df84ff7f49aeffc489707c2`
        );

        setItem(itemRes.data);

        const trailerVid = videoRes.data.results?.find(
          (v) => v.type === "Trailer" && v.site === "YouTube"
        );
        setTrailer(trailerVid || null);

        setCast(creditsRes.data.cast?.slice(0, 8) || []);

        setLoading(false);
      } catch (error) {
        console.log(error);
        setLoading(false);
      }
    }

    fetchData();
  }, [id, type]);

  if (loading || !item) {
    return (
      <div className="bg-dark min-vh-100 d-flex justify-content-center align-items-center">
        <ClimbingBoxLoader color="#fff" />
      </div>
    );
  }

  return (
    <div
      className="min-vh-100 text-white details-page"
      style={{
        backgroundImage: item.backdrop_path
          ? `url(https://image.tmdb.org/t/p/original${item.backdrop_path})`
          : "none",
      }}
    >
      <div className="details-overlay">
        <div className="container py-5">
          <div className="row align-items-center g-5">
            
            {/* Poster */}
            <div className="col-md-4 text-center">
              <img
                src={
                  item.poster_path
                    ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
                    : "https://via.placeholder.com/500x750?text=No+Image"
                }
                className="img-fluid rounded shadow-lg"
                alt={item.title || item.name}
              />
            </div>

            {/* Details */}
            <div className="col-md-8">
              <h1 className="fw-bold mb-2">{item.title || item.name}</h1>

              {item.tagline && (
                <p className="fst-italic text-warning">{item.tagline}</p>
              )}

              <div className="d-flex align-items-center gap-3 my-3">
                <span className="badge bg-danger fs-6">
                  ⭐ {item.vote_average?.toFixed(1) || "N/A"}
                </span>

                <span className="text-light opacity-75">
                  {(item.release_date || item.first_air_date)?.slice(0, 4) ||
                    "----"}
                </span>

                <span className="badge bg-info">{type.toUpperCase()}</span>
              </div>

              {/* Genres */}
              <div className="mb-3">
                {item.genres?.map((g) => (
                  <span key={g.id} className="badge bg-secondary me-2">
                    {g.name}
                  </span>
                ))}
              </div>

              <p className="lead">
                {item.overview || "No description available."}
              </p>

              {/* Trailer */}
              {trailer ? (
                <div className="ratio ratio-16x9 mt-4 rounded overflow-hidden shadow">
                  <iframe
                    src={`https://www.youtube.com/embed/${trailer.key}`}
                    title="Trailer"
                    allowFullScreen
                  />
                </div>
              ) : (
                <p className="mt-4 text-white">
                  🎬 Trailer not available for this {type}.
                </p>
              )}

              {/* Cast */}
              {cast.length > 0 && (
                <div className="mt-5">
                  <h4>Cast</h4>
                  <div className="d-flex flex-wrap gap-3">
                    {cast.map((actor) => (
                      <div key={actor.id} className="text-center">
  <img
    src={
      actor.profile_path
        ? `https://image.tmdb.org/t/p/w200${actor.profile_path}`
        : "https://via.placeholder.com/100x150?text=No+Image"
    }
    alt={actor.name}
    className="rounded mb-1"
    style={{ width: "100px", height: "150px", objectFit: "cover" }}
  />
  <p className="m-0 text-white" style={{ textShadow: "1px 1px 2px #000" }}>
    {actor.name}
  </p>
  <small className="text-white" style={{ textShadow: "1px 1px 2px #000" }}>
    {actor.character}
  </small>
</div>

                    ))}
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
