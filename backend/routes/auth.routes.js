const { Router } = require("express");
const authcontroller = require("../controllers/auth.controllers.js");
const authusersmiddleware = require("../middlewares/auth.middleware.js");

const authRouter = Router();

// Register user
authRouter.post("/register", authcontroller.registerController);

// Login user (supports both POST and GET)
authRouter.post("/login", authcontroller.loginUserController);
authRouter.get("/login", authcontroller.loginUserController);

// Logout user
authRouter.post("/logout", authcontroller.logoutcontroller);
authRouter.get("/logout", authcontroller.logoutcontroller);

// Current user profile
authRouter.get("/get-me", authusersmiddleware.authusers, authcontroller.authuserscontroller);
authRouter.get("/me", authusersmiddleware.authusers, authcontroller.authuserscontroller);

// List all registered users
authRouter.get("/users", authcontroller.findalluserscontroller);
authRouter.get("/get", authcontroller.findalluserscontroller);

module.exports = authRouter;