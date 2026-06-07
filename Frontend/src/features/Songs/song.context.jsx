import { createContext, useState } from "react";
export const SongContext = createContext();
export const SongContextProvider = ({ children }) => {
  const [song, setSong] = useState([]);
  const [getSong, setGetSong] = useState(null);
  const [loading, setLoading] = useState(false);

  return (
    <SongContext.Provider
      value={{ song, setSong, loading, setLoading, getSong, setGetSong }}
    >
      {children}
    </SongContext.Provider>
  );
};
