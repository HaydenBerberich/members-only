# Members Only

A small clubhouse message board built with **Node.js, Express, PostgreSQL, EJS, and Passport**. Users can create accounts, log in, join the club with a passcode, post messages, and access admin functionality.

## Live Demo

[Open the deployed application](#)

**Demo club passcode:** `Password123`

Use this passcode on the deployed application to join the club. It is a shared demo passcode, not a user account password.

## Features

- User registration with hashed passwords using bcrypt
- Login and logout with Passport Local
- Persistent login sessions using Express sessions
- Club membership activated with a passcode
- Create messages associated with the logged-in user
- Display message authors and timestamps to logged-in users
- Admin access activated with a passcode
- Admin-only message deletion
- PostgreSQL relational data model connecting users and messages

## Built With

- **Node.js** – JavaScript runtime
- **Express** – Server-side framework and routing
- **PostgreSQL** – Relational database
- **pg** – PostgreSQL client for Node.js
- **EJS** – Server-rendered views
- **Passport.js / passport-local** – Local authentication
- **express-session** – Session management
- **bcryptjs** – Password hashing

## Running Locally

### Prerequisites

- Node.js
- PostgreSQL

### 1. Clone the repository

```bash
git clone https://github.com/HaydenBerberich/members-only.git
cd members-only
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create a PostgreSQL database

Create a database for the application, for example:

```sql
CREATE DATABASE members_only;
```

### 4. Configure environment variables

Create a `.env` file in the project root:

```env
DATABASE_URL=postgresql://USERNAME:PASSWORD@localhost:5432/members_only
SESSION_SECRET=replace_this_with_a_long_random_secret
CLUB_PASSWORD=choose_a_club_passcode
```

Replace the database credentials with your local PostgreSQL username and password. Keep `.env` out of version control.

### 5. Create the database tables

The database setup script creates the `users` and `messages` tables:

```bash
node --env-file=.env db/populatedb.js
```

Run this against a new, empty application database. The script creates the tables; it does not migrate or preserve existing data.

### 6. Start the application

```bash
node --env-file=.env app.js
```

Then open [http://localhost:3000](http://localhost:3000).

## Database Structure

The application uses two tables:

### `users`

Stores account information, bcrypt password hashes, club membership status, and admin status.

### `messages`

Stores each message's title, text, timestamp, and `user_id` foreign key referencing the user who created it. One user can create multiple messages.

## Authentication and Authorization

Passport Local verifies a user's email and password. Passwords are hashed with bcrypt before being stored. Passport serializes the user ID into the session and deserializes the user on subsequent requests.

Route middleware restricts authenticated and admin-only actions on the server.

---

This project was built as part of [The Odin Project](https://www.theodinproject.com/) NodeJS curriculum.
