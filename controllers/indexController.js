import bcrypt from "bcryptjs";
import {
  addUser,
  updateMembershipById,
  updateAdminById,
  addMessage,
  getMessages,
  getUsers,
  deleteMessage,
} from "../db/queries.js";

export async function getHome(req, res) {
  const messages = await getMessages();
  const users = await getUsers();

  res.render("index", { messages, users });
}

export function getSignUp(req, res) {
  res.render("sign-up", { error: null });
}

export async function postSignUp(req, res) {
  const firstName = req.body.firstName;
  const lastName = req.body.lastName;
  const email = req.body.email;
  const password = req.body.password;
  const confirmPassword = req.body.confirmPassword;
  const hashedPassword = await bcrypt.hash(password, 10);

  if (password !== confirmPassword)
    return res.render("sign-up", { error: "Passwords do not match." });

  await addUser(firstName, lastName, email, hashedPassword);

  res.render("login");
}

export function getLogin(req, res) {
  res.render("login");
}

export async function postLogout(req, res) {
  req.logout((err) => {
    if (err) {
      return next(err);
    }

    res.redirect("/");
  });
}

export function getJoinClub(req, res) {
  res.render("join-club", { error: null });
}

export async function postJoinClub(req, res) {
  const { clubPassword } = req.body;
  const id = req.user.id;

  if (clubPassword !== process.env.CLUB_PASSWORD)
    return res.render("join-club", { error: "Incorrect password." });

  await updateMembershipById(id);

  res.redirect("/");
}

export function getAddAdmin(req, res) {
  res.render("add-admin", { error: null });
}

export async function postAddAdmin(req, res) {
  const { clubPassword } = req.body;
  const id = req.user.id;

  if (clubPassword !== process.env.CLUB_PASSWORD)
    return res.render("add-admin", { error: "Incorrect password." });

  await updateAdminById(id);

  res.redirect("/");
}

export function getAddMessage(req, res) {
  res.render("add-message");
}

export async function postAddMessage(req, res) {
  const { title, message } = req.body;
  const { id } = req.user;

  await addMessage(id, title, message);

  res.redirect("/");
}

export function isAuthenticated(req, res, next) {
  if (!req.isAuthenticated()) return res.status(403).send("Forbidden");

  next();
}

export function isAdmin(req, res, next) {
  if (!req.isAuthenticated() || !req.user.is_admin)
    return res.status(403).send("Forbidden");

  next();
}

export async function postDeleteMessage(req, res) {
  const { id } = req.params;

  await deleteMessage(id);

  res.redirect("/");
}
