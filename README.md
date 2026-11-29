[README.md](https://github.com/user-attachments/files/35578230/README.md)[Uploadin# Library Catalog – Patron Client

The patron-facing catalog for browsing and searching books. Built with React, Vite and React Router, and powered by a NestJS backend.

## Features

**Core**
- Responsive grid of book cards
- Book detail page with full book information
- Genre filter
- Debounced live search (title or author)
- Loading, error and empty states

**Stretch**
- Sort control (title or author)
- Skeleton-loading UI instead of a plain "Loading..." message

## Getting started

### Prerequisites
- Node.js 18 or newer
- The NestJS backend running and reachable (see [API contract](#api-contract))

### Install and run

```bash
cd client
npm install
npm install react-router-dom   # if not already in package.json
npm run dev
```

The app runs at http://localhost:5173 by default.

### Environment variables

Create `client/.env`:

```
VITE_API_URL=http://localhost:3000
```

| Variable        | Description                              |
| --------------- | ---------------------------------------- |
| `VITE_API_URL`  | Base URL of the NestJS backend (no trailing slash) |

Vite only reads `.env` at startup, so restart the dev server after changing it.

### Backend CORS

The browser will block requests unless the backend allows the client's origin. In NestJS `main.ts`:

```ts
app.enableCors({ origin: 'http://localhost:5173' });
```

### Other scripts

```bash
npm run build     # production build
npm run preview   # preview the production build
```

## Project structure

```
client/
├── .env
└── src/
    ├── main.jsx                  # Mounts <App /> inside <BrowserRouter>
    ├── App.jsx                   # Routes: "/" and "/books/:id"
    ├── index.css                 # Global styles
    ├── lib/
    │   └── cover.js              # Placeholder cover colour + genre name helper
    ├── pages/
    │   ├── HomePage.jsx          # Holds shared filter state (genre, search, sort)
    │   └── BookDetail.jsx        # Reads :id via useParams(), fetches GET /books/:id
    └── components/
        ├── BookGrid.jsx          # Fetches GET /books; loading / error / empty states
        ├── BookCard.jsx          # Renders one book (keyed by id when mapped)
        ├── SearchBar.jsx         # Debounced input (setTimeout + cleanup)
        └── GenreFilter.jsx       # Genre dropdown, loaded from GET /genres
```

## How it works

- **Shared filter state.** `HomePage` owns `genreId`, `search` and `sortBy`. `SearchBar` and `GenreFilter` update it; `BookGrid` reads it.
- **Fetching.** `BookGrid` refetches whenever `genreId` or `search` changes, sending them as query params on `GET /books`. Each request uses an `AbortController`, so a slow older response can't overwrite a newer one.
- **Debounced search.** `SearchBar` keeps its own input value and calls `onSearch` 300 ms after the patron stops typing. The effect cleanup clears the pending timer on every keystroke.
- **Sorting.** Done client-side on the fetched results, so changing the sort doesn't trigger a new request.
- **States.** Skeleton cards while loading, a retry button on errors, and an empty state with a "Clear search and genre" action when filters return nothing. The detail page also handles 404s.

## API contract

The client assumes the following. Adjust the components if your backend differs.

| Endpoint                          | Notes                                                        |
| --------------------------------- | ------------------------------------------------------------ |
| `GET /books?genreId=&search=`     | Returns an array of books (or `{ data: [...] }` / `{ books: [...] }`). `search` should match title or author. Both params are optional. |
| `GET /books/:id`                  | Returns one book. Respond with `404` if it doesn't exist.    |
| `GET /genres`                     | Returns `[{ id, name }]` for the genre filter.               |

**Book fields used:** `id`, `title`, `author`, `genre` (string or `{ name }`), `description`, and optionally `publisher`, `publishedYear`, `pages`, `isbn`, `copiesAvailable`. Missing optional fields are simply omitted from the detail page.

## Manual test checklist

- [ ] Home page shows a grid of books; resizing the window reflows the columns
- [ ] Typing in search waits briefly, then filters (check the Network tab: one request, not one per keystroke)
- [ ] Choosing a genre filters the grid; combining genre and search works
- [ ] A search with no matches shows the empty state; "Clear search and genre" resets it
- [ ] Stopping the backend shows the error state; restarting it and clicking "Try again" recovers
- [ ] Clicking a card opens `/books/:id`; refreshing that page still works
- [ ] Visiting `/books/does-not-exist` shows "Book not found"
- [ ] Sort by title and author reorders the grid
g README.md…]()
