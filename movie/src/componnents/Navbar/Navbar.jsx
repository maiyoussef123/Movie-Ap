import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './Navbar.css';

export default function Navbar({ searchTerm, setSearchTerm }) {
  const [dataAbi, setDataAbi] = useState([]);

  const getData = async () => {
    if (!searchTerm) {
      setDataAbi([]);
      return;
    }

    try {
      const movieRes = await axios.get(
        `https://api.themoviedb.org/3/search/movie`,
        { params: { api_key: 'YOUR_API_KEY', query: searchTerm } }
      );
      const tvRes = await axios.get(
        `https://api.themoviedb.org/3/search/tv`,
        { params: { api_key: 'YOUR_API_KEY', query: searchTerm } }
      );

      const combined = [
        ...movieRes.data.results.map(m => ({ ...m, type: 'movie' })),
        ...tvRes.data.results.map(t => ({ ...t, type: 'tv' }))
      ];
      setDataAbi(combined);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getData();
  }, [searchTerm]);

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container-fluid">
         <h1> Welcome to <span className="cl-danger"> 🎬Mov</span><span className="cl-primary">ies</span></h1>

          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav m-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className="nav-link" to="/movies">Movies</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/tv">TV Shows</Link>
              </li>
             <li className="nav-item">
    <Link 
      to="/login" 
      className="btn btn-outline-danger my-sm-0" // نفس التنسيق بتاع الزرار
    >
      Login
    </Link>
  </li>
            </ul>
            <form className="d-flex" onSubmit={e => e.preventDefault()}>
              <input
                className="form-control me-2"
                type="search"
                placeholder="Search for movies or TV shows..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </form>
          </div>
        </div>
      </nav>

      {/* نتائج البحث */}
      {searchTerm && (
        <div className="search-results container mt-3">
          {dataAbi.length > 0 ? (
            <div className="row">
              {dataAbi.map(item => (
                <div key={item.id} className="col-md-3 mb-3">
                  <Link
                    to={`/${item.type}/${item.id}`}
                    className="text-decoration-none text-dark"
                    onClick={() => setSearchTerm('')} // تمسح النص بعد الضغط
                  >
                    <div className="card">
                      <img
                        src={item.poster_path ? `https://image.tmdb.org/t/p/w500${item.poster_path}` : 'https://via.placeholder.com/500x750'}
                        className="card-img-top"
                        alt={item.title || item.name}
                      />
                      <div className="card-body">
                        <h5 className="card-title">{item.title || item.name}</h5>
                        <span className="badge bg-info">{item.type.toUpperCase()}</span>
                        <p className="card-text">⭐ {item.vote_average}</p>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center mt-3">No results found.</p>
          )}
        </div>
      )}
    </>
  );
}
