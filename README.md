# Coding Blog

A full-stack MERN blog for coding examples and notes. Notes are organized in
nested categories (for example React / Hooks / Default) and browsed from a
collapsible sidebar. Visitors can read everything, logged-in users can save
documents to their favorites, and admins write and edit content from an
in-app editor.

**Live site:** https://isaacjcarnes.github.io/CodingBlog/
**Backend:** https://codingblog-nh3g.onrender.com

## Features

- Nested categories shown as a sidebar tree, category pages that list their
  subcategories and documents, and a homepage linking every top-level category.
- Documents with headings, paragraphs, code blocks and links, written in a
  simple content format.
- Register, log in and log out with JWT authentication. Logins are remembered
  between visits and end automatically when the token expires.
- Favorites: logged-in users star documents and see them grouped by category
  on their Favorites page.
- Admin editor for creating and updating categories and documents.
- Light and dark themes that follow the system setting and remember the choice.
- Mobile-first, responsive layout with a slide-out sidebar on phones.

## Tech stack

| Part     | Tools                                                        |
| -------- | ------------------------------------------------------------ |
| Frontend | React 19, TypeScript, React Router, Axios, Vite, oxlint      |
| Backend  | Node.js, Express 5, Mongoose, JSON Web Tokens, bcrypt        |
| Database | MongoDB Atlas                                                |
| Hosting  | GitHub Pages for the frontend, Render for the backend     |

## Project structure

```text
backend/
  config/connection.js   MongoDB connection
  models/                User, Category and Document schemas
  routes/                User, category and document routes
  utils/auth.js          JWT check and admin check middleware
  utils/errors.js        Error handler that sends safe JSON errors
  index.js               Express app
frontend/
  src/components/        Header, sidebar tree, login modal, buttons
  src/context/           Auth, categories, documents and theme contexts
  src/hooks/             useLocalStorage and useRequiredContext
  src/pages/             Home, category, document, favorites and admin pages
```

## Running locally

You need Node.js 22 or newer and a MongoDB connection string (for example a
free MongoDB Atlas cluster).

1. Install everything from the project root:

   ```bash
   npm run install-all
   ```

2. Create `backend/.env` based on `backend/.env.example`:

   ```bash
   MONGO_URI=your-mongodb-connection-string
   JWT_SECRET=a-long-random-secret
   # Optional, defaults to 3000
   PORT=3000
   ```

3. Create `frontend/.env` based on `frontend/.env.example`:

   ```bash
   VITE_API_URL=http://localhost:3000
   ```

4. Start the backend and frontend together:

   ```bash
   npm run dev
   ```

   The site opens at http://localhost:5173/CodingBlog/. 
   The backend stops if it can't reach the database.

### Making an admin

New accounts are regular users. To give an account admin access, set its
`isAdmin` field to `true` in the `users` collection in MongoDB, then log in
again so the new token includes it.

## API

All responses are JSON. Errors look like `{ "message": "..." }`.

**Auth** marks routes that need an `Authorization: Bearer <token>` header.
**Admin** routes also need the user to be an admin. Tokens last 2 hours.

### Users

| Method | Endpoint          | Access | Description                                              |
| ------ | ----------------- | ------ | -------------------------------------------------------- |
| POST   | `/register`       | Public | Creates an account from `username`, `email`, `password`. Returns `{ token, user }`. |
| POST   | `/login`          | Public | Logs in with `email` and `password`. Returns `{ token, user }`. |
| PUT    | `/favorites/:id`  | Auth   | Adds document `:id` to the user's favorites. Returns the favorites list. |
| DELETE | `/favorites/:id`  | Auth   | Removes document `:id` from the user's favorites. Returns the favorites list. |

### Categories

| Method | Endpoint         | Access | Description                                                     |
| ------ | ---------------- | ------ | --------------------------------------------------------------- |
| GET    | `/category`      | Public | Lists all categories.                                           |
| GET    | `/category/:id`  | Public | Gets one category, or 404 if it doesn't exist.                  |
| POST   | `/category`      | Admin  | Creates a category from `name`, `description`, `categoryParent`, `hasPage`, `expandable`. |
| PUT    | `/category/:id`  | Admin  | Updates a category and returns the new version.                 |
| DELETE | `/category/:id`  | Admin  | Deletes a category.                                             |

### Documents

| Method | Endpoint         | Access | Description                                                     |
| ------ | ---------------- | ------ | --------------------------------------------------------------- |
| GET    | `/document`      | Public | Lists all documents.                                            |
| GET    | `/document/:id`  | Public | Gets one document, or 404 if it doesn't exist.                  |
| POST   | `/document`      | Admin  | Creates a document from `name`, `content` and `category` (a category id). |
| PUT    | `/document/:id`  | Admin  | Updates a document and returns the new version.                 |
| DELETE | `/document/:id`  | Admin  | Deletes a document.                                             |

### Status codes

| Code | Meaning                                                       |
| ---- | ------------------------------------------------------------- |
| 400  | Invalid id, failed validation, wrong login or duplicate value |
| 401  | Missing, invalid or expired token                             |
| 403  | Logged in, but not an admin                                   |
| 404  | No item with that id                                          |
| 500  | Unexpected server error (details are only logged on the server) |

## Deployment

- **Frontend:** pushing to `main` runs `.github/workflows/main.yml`, which
  builds the site and publishes it to GitHub Pages. Set the `VITE_API_URL`
  repository secret to the live backend URL. The build also copies
  `index.html` to `404.html` so refreshing any page works on GitHub Pages.
- **Backend:** deploy `backend/` to a Node host such as Render with
  `npm install` and `npm start`, and set `MONGO_URI` and `JWT_SECRET` in its
  environment. The frontend's address must be in `allowedOrigins` in
  `backend/index.js`.
