import React, { useEffect, useRef, useState } from "react";
import "../style/MusicPlayer.scss";
import { useSong } from "../../Songs/Hooks/useSong";
import FaceExpression from "../../Expression/components/FaceExpression";

const MusicPlayer = () => {
  const { handleGetSong, loading, getSong } = useSong();
  const [isPlaying, setisPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef(null);
  const progress = duration ? (currentTime / duration) * 100 : 0;
  if (loading) {
    return <h1>Loading...</h1>;
  }
  const formatTime = (time) => {
    if (!time) return "0:00";

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60)
      .toString()
      .padStart(2, "0");

    return `${minutes}:${seconds}`;
  };

  function handleSeek(e) {
    const width = e.currentTarget.clientWidth;
    const clickX = e.nativeEvent.offsetX;
    const newTime = (clickX / width) * duration;
    audioRef.current.currentTime = newTime;
    setisPlaying(isPlaying);
  }
  function playing() {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }

    setisPlaying(!isPlaying);
  }
  return (
    <>
      <FaceExpression
        onClick={(expression) => {
          handleGetSong(expression);
          console.log(expression);
        }}
      />
      <div className="player-wrapper">
        <div className="player-container">
          {/* Album Art */}
          <div className="album-art">
            <img src={getSong?.posterUrl} />
          </div>

          {/* Info & Controls */}
          <div className="player-main">
            <div className="song-info">
              <h2>{getSong?.title}</h2>
              <span className="mood-tag">{getSong?.mood}</span>
            </div>

            <div className="progress-section">
              <span className="time">{formatTime(currentTime)}</span>
              <div className="progress-bar" onClick={handleSeek}>
                <div
                  className="progress-fill"
                  style={{ width: `${progress}%` }}
                ></div>
                {/* <div className="progress-thumb">{Math.floor(duration)}s</div> */}

                {/* 
                <audio ref={audioRef} src={getSong?.songUrl}></audio> */}
              </div>
              <audio
                ref={audioRef}
                src={getSong?.songUrl}
                onTimeUpdate={() =>
                  setCurrentTime(audioRef.current.currentTime)
                }
                onLoadedMetadata={() => setDuration(audioRef.current.duration)}
              ></audio>
              <span className="time">{formatTime(duration)}</span>
            </div>

            <div className="controls-section">
              <div className="playback-controls">
                <button className="skip-btn">5s</button>
                <button className="nav-btn">⏮</button>

                <button className="play-pause-btn" onClick={playing}>
                  {isPlaying ? "⏸" : "▶"}
                </button>

                <button className="nav-btn">⏭</button>
                <button className="skip-btn">5s</button>
              </div>

              <div className="volume-speed-controls">
                <span className="speed">1x</span>
                <div className="volume-bar">
                  <div className="vol-fill"></div>
                  <div className="vol-thumb"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MusicPlayer;
