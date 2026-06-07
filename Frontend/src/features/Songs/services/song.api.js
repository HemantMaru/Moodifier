import axios from "axios";
const api = axios.create({
  baseURL: "http://localhost:3000",
  withCredentials: true,
});

export const getSongs = async (mood) => {
  const response = await api.get("/api/song/getsongs?mood=" + mood);
  return response.data;
};

// export const createSong=async (song,mood)=>{
//   const response=api.get('/api/song',{

//   })
//   return (await response)

// }
