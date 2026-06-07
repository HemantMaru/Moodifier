import React from "react";
import FaceExpression from "./features/Expression/components/FaceExpression";
import { RouterProvider } from "react-router";
import { router } from "../src/app.routes";
import "../src/features/Auth/shared/global.scss";
import { SongContextProvider } from "./features/Songs/song.context";
import { AuthContextProvider } from "./features/Auth/auth.context";
const App = () => {
  return (
    <>
      {/* <FaceExpression /> */}
      <AuthContextProvider>
        <SongContextProvider>
          <RouterProvider router={router} />
        </SongContextProvider>
      </AuthContextProvider>
    </>
  );
};

export default App;
