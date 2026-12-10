# HeroesApp

A single-page application built with React to browse and search Marvel and DC heroes. It was built as practice for routing, authentication flows and global state in React.

## Live demo

<!-- TODO: replace with the real Vercel URL -->
https://YOUR-PROJECT.vercel.app

<!-- TODO: add the image at docs/screenshot.png -->
![HeroesApp screenshot](docs/screenshot.png)

## Features

- **Login and logout** with a mock user, persisted in `localStorage`
- **Protected routes**: only a logged-in user can see the heroes pages, and the login page redirects away once logged in
- **Last visited page**: after logging in, the user returns to the last page they were on
- **Hero lists by publisher** (Marvel / DC)
- **Hero detail page** with a dynamic route (`/hero/:id`)
- **Search by name**, with the search kept in the URL query string (`/search?q=bat`), so results can be shared or bookmarked

## Tech stack

| Area | Technology |
|---|---|
| UI | React 18, Bootstrap 5 |
| Routing | React Router 6 (nested routes, `Navigate`, `useParams`, `useLocation`) |
| State | Context API + `useReducer` |
| Other | Custom hook `useForm`, `query-string` |
| Tooling | Create React App |

## Project structure

```
src/
├── auth/        # AuthContext, AuthProvider, reducer and login page
├── heroes/      # Pages, components, helpers and the heroes' data
├── hooks/       # Reusable hooks (useForm)
├── router/      # AppRouter, PrivateRoute and PublicRoute
└── UI/          # Shared components (Navbar)
```

## Getting started

Requirements: Node.js 18 or later.

```bash
git clone https://github.com/rnico2293/react-heroesApp.git
cd react-heroesApp
npm install
npm start
```

The app opens at http://localhost:3000. Click **Login** to enter with the demo user.

## Testing

Tests are written with Jest and React Testing Library. They cover the hero helpers, the auth reducer and the redirect to the last visited page after login.

```bash
npm test -- --watchAll=false
```

## Scripts

| Command | Description |
|---|---|
| `npm start` | Runs the app in development mode |
| `npm run build` | Builds the app for production into `build/` |
| `npm test` | Runs the tests |

## Author

**Nicolás Rodríguez** · [LinkedIn](https://www.linkedin.com/in/nicolas-rodriguez-buonomo/) · [GitHub](https://github.com/rnico2293)
