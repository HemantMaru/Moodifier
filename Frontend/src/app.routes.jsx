import { createBrowserRouter } from "react-router";
import Register from "./features/Auth/pages/Register";
import Login from "./features/Auth/pages/Login";
import Home from "./features/Auth/pages/Home";
import MusicPlayer from "./features/Auth/pages/MusicPlayer";
import Protected from "./features/Auth/components/Protected";
export const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  {
    path: "/player",
    element: (
      <Protected>
        <MusicPlayer />
      </Protected>
    ),
  },
  {
    path: "/Login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
]);
