const express = require("express");
const authRouter = express.Router();
const authmiddleware = require("../middleware/auth.middleware");
const authController = require("../controllers/auth.controller");
authRouter.post("/register", authController.userRegister);
authRouter.post("/login", authController.userLogin);
authRouter.get(
  "/get-me",
  authmiddleware.authUserMiddleware,
  authController.getme,
);

authRouter.get(
  "/logout",
  authmiddleware.authUserMiddleware,
  authController.logoutUser,
);

module.exports = authRouter;
