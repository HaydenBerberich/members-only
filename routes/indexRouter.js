import { Router } from "express";
import passport from "passport";
import {
  getHome,
  getSignUp,
  postSignUp,
  getLogin,
  postLogout,
  getJoinClub,
  postJoinClub,
  getAddAdmin,
  postAddAdmin,
  getAddMessage,
  postAddMessage,
  isAuthenticated,
  isAdmin,
  postDeleteMessage,
} from "../controllers/indexController.js";

const indexRouter = Router();

indexRouter.get("/", getHome);

indexRouter.get("/sign-up", getSignUp);
indexRouter.post("/sign-up", postSignUp);

indexRouter.get("/login", getLogin);
indexRouter.post(
  "/login",
  passport.authenticate("local", {
    successRedirect: "/",
    failureRedirect: "/login",
  }),
);

indexRouter.post("/logout", postLogout);

indexRouter.get("/join-club", isAuthenticated, getJoinClub);
indexRouter.post("/join-club", isAuthenticated, postJoinClub);

indexRouter.get("/add-admin", isAuthenticated, getAddAdmin);
indexRouter.post("/add-admin", isAuthenticated, postAddAdmin);

indexRouter.get("/add-message", isAuthenticated, getAddMessage);
indexRouter.post("/add-message", isAuthenticated, postAddMessage);

indexRouter.post("/delete-message/:id", isAdmin, postDeleteMessage);

export default indexRouter;
