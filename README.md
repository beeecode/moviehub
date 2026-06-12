# MovieHub

MovieHub is a modern movie discovery dashboard built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **TanStack Query**, **React Router**, **Axios**, and the **TMDB API**.

The app allows users to browse movies, search for titles, apply filters, and view detailed information about each movie in a clean and responsive dashboard interface.

## Overview

This project was built as a frontend assessment for a Frontend Engineer role. The goal was to create a polished movie discovery experience with a strong focus on clean UI implementation, reusable components, API integration, state management, and maintainable code structure.

The interface follows a simple light-dashboard style with a sidebar navigation, movie sections, compact poster cards, filter controls, loading states, error states, and a detailed movie view.

## Features

* Movie discovery home page
* Now Playing, Popular Movies, Top Rated, and Upcoming movie sections
* Search functionality with debounce
* URL-backed search and filter state
* Genre, year, rating, and sort filters
* Clear filters option
* Movie details page with full metadata
* Recommended movies section
* Director and cast information
* UI-only favorite button saved in `localStorage`
* Loading, error, and empty states
* Responsive layout for desktop, tablet, and mobile screens
* Reusable components for cards, grids, sections, buttons, inputs, and states

## Tech Stack

* React.js
* TypeScript
* Vite
* Tailwind CSS
* React Router
* TanStack Query
* Axios
* lucide-react
* clsx
* TMDB API

## Folder Structure

```text
src/
  app/
    providers.tsx
    router.tsx

  components/
    common/
    layout/
    movies/

  features/
    movies/
      api/
      hooks/
      types/

  hooks/
  lib/
  pages/
  styles/
  main.tsx
```

## Getting Started

Follow the steps below to run the project locally.

### 1. Clone the repository

```bash
git clone https://github.com/beeecode/moviehub.git
cd moviehub
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create an environment file

Create a `.env` file from the example file:

```bash
cp .env.example .env 
```

For Windows PowerShell, use:

```powershell
Copy-Item .env.example .env
```

### 4. Add your TMDB access token

Open the `.env` file and add your TMDB API read access token:

```env
VITE_TMDB_ACCESS_TOKEN=your_tmdb_access_token_here
VITE_TMDB_IMAGE_BASE_URL=https://image.tmdb.org/t/p
```

You can get an API token from your TMDB account settings.

### 5. Start the development server

```bash
npm run dev
```

The app will run locally on:

```text
http://localhost:5173
```

### 6. Build for production

```bash
npm run build
```

## Environment Variables

The project uses environment variables to keep API configuration separate from the source code.

```env
VITE_TMDB_ACCESS_TOKEN=your_tmdb_access_token_here
VITE_TMDB_IMAGE_BASE_URL=https://image.tmdb.org/t/p
```

A real `.env` file should not be committed to GitHub. Only `.env.example` should be included in the repository.

## Available Scripts

```bash
npm run dev
```

Starts the local development server.

```bash
npm run build
```

Creates a production-ready build.

```bash
npm run preview
```

Previews the production build locally.

## API Provider

Movie data is provided by [The Movie Database](https://www.themoviedb.org/).

The app uses TMDB endpoints for:

* Movie lists
* Movie search
* Movie discovery and filters
* Genres
* Movie details
* Credits
* Recommendations

## Implementation Notes

* Axios is configured centrally in `src/lib/axios.ts`.
* Movie API requests and helper functions are handled in `src/features/movies/api/movieApi.ts`.
* TanStack Query is used for API state management, caching, loading, and error handling.
* Search and filter values are stored in the URL so results can be shared or revisited.
* Movie image URLs are generated through a helper function instead of being hardcoded in components.
* The favorite button is a UI-only feature and stores selected movies locally in the browser.

