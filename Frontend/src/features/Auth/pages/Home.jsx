import React from "react";
import "../style/Home.scss";
import { Navigate, useNavigate } from "react-router";

const Home = () => {
  const navigate = useNavigate();
  return (
    <div className="home-container">
      {/* Background Video - Using a high-quality placeholder */}
      {/* <video autoPlay muted loop className="bg-video">
        <source src="/video" type="video/mp4" />
      </video> */}
      {/* <video
        className="bg-video"
        autoplay
        muted
        loop
        src="/video/music.mp4"
      ></video> */}

      <video autoPlay muted loop playsInline className="bg-video">
        <source src="/video/music.mp4" type="video/mp4" />
      </video>

      {/* Overlay for better readability */}
      <div className="overlay"></div>

      {/* Navigation */}
      <nav className="navbar">
        <div className="logo">
          <svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor">
            <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
          </svg>
          <span>MERN-Music</span>
        </div>
        <div className="auth-buttons">
          <button
            className="btn btn-login"
            onClick={function () {
              navigate("/login");
            }}
          >
            Log In
          </button>
          <button
            className="btn btn-signup"
            onClick={function () {
              navigate("/register");
            }}
          >
            Sign Up
          </button>
        </div>
      </nav>

      {/* Hero Content */}
      <main className="hero-section">
        <div className="content">
          <span className="badge">Trending Now</span>
          <h1>Feel the Rhythm of the Night</h1>
          <p>
            Discover millions of songs, playlists, and podcasts tailored just
            for you. High-quality audio, anywhere, anytime.
          </p>
          <div className="hero-actions">
            <button className="btn btn-primary">Listen Now</button>
            <button className="btn btn-outline">Explore Library</button>
          </div>
        </div>
      </main>

      {/* Mini Player UI (Bottom Fixed) */}
      <div className="bottom-player-bar">
        <div className="song-details">
          <img
            src="https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=200&auto=format&fit=crop"
            alt="Current Song"
          />
          <div className="text">
            <strong>Midnight City</strong>
            <span>M83 • Electronic</span>
          </div>
        </div>

        <div className="player-controls-center">
          <div className="playback-btns">
            <button>⏮</button>
            <button className="play-pause">▶</button>
            <button>⏭</button>
          </div>
          <div className="progress-bar-container">
            <span>1:24</span>
            <div className="bar">
              <div className="fill"></div>
            </div>
            <span>4:03</span>
          </div>
        </div>

        <div className="volume-controls">
          <span>🔈</span>
          <div className="vol-bar"></div>
        </div>
      </div>
    </div>
  );
};

export default Home;
