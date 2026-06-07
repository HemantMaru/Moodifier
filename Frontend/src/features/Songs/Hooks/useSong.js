import { useContext } from "react";
import { SongContext } from "../song.context";
import { getSongs } from "../services/song.api";

export const useSong = () => {
  const context = useContext(SongContext);
  const { loading, setLoading, getSong, setGetSong } = context;

  if (!context) {
    throw new Error("useSong must be used within SongContextProvider");
  }

  const handleGetSong = async (mood) => {
    setLoading(true);
    const response = await getSongs(mood);
    setGetSong(response.song);
    console.log(response.song);
    setLoading(false);
  };

  return {
    handleGetSong,
    loading,
    getSong,
  };
};
