import pool from "./pool.js";

export async function addUser(firstName, lastName, email, password) {
  await pool.query(
    "INSERT INTO users (first_name, last_name, email, password) VALUES ($1, $2, $3, $4);",
    [firstName, lastName, email, password],
  );
}

export async function getUserByEmail(email) {
  const { rows } = await pool.query("SELECT * FROM users WHERE email = $1;", [
    email,
  ]);

  return rows[0];
}

export async function getUserById(id) {
  const { rows } = await pool.query("SELECT * FROM users WHERE id = $1;", [id]);

  return rows[0];
}

export async function updateMembershipById(id) {
  await pool.query("UPDATE users SET membership_status = true WHERE id = $1;", [
    id,
  ]);
}

export async function updateAdminById(id) {
  await pool.query("UPDATE users SET is_admin = true WHERE id = $1;", [id]);
}

export async function addMessage(id, title, message) {
  await pool.query(
    "INSERT INTO messages (user_id, title, text) VALUES ($1, $2, $3);",
    [id, title, message],
  );
}

export async function getMessages() {
  const { rows } = await pool.query("SELECT * FROM messages;");

  return rows;
}

export async function getUsers() {
  const { rows } = await pool.query("SELECT * FROM users;");

  return rows;
}

export async function deleteMessage(id) {
  await pool.query("DELETE FROM messages WHERE id = $1;", [id]);
}
