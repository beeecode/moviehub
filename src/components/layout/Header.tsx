import { ListFilter, Menu, Search } from "lucide-react";
import { FormEvent, useEffect, useState } from "react";
import {
  Link,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router-dom";

interface HeaderProps {
  onMenuClick: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const shouldShowDashboardToolbar = location.pathname === "/";
  const pageTitle = location.pathname.startsWith("/movies/")
    ? "Movie details"
    : "Search movies";

  useEffect(() => {
    setQuery(searchParams.get("q") ?? "");
  }, [searchParams]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalizedQuery = query.trim();

    if (normalizedQuery) {
      navigate(`/search?q=${encodeURIComponent(normalizedQuery)}`);
      return;
    }

    navigate("/search");
  }

  if (!shouldShowDashboardToolbar) {
    return (
      <header className="sticky top-0 z-20 border-b border-ink-100 bg-white/95 backdrop-blur lg:hidden">
        <div className="flex h-16 items-center gap-3 px-4">
          <button
            type="button"
            aria-label="Open navigation"
            className="focus-ring inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-ink-600 transition hover:bg-ink-100 hover:text-ink-900"
            onClick={onMenuClick}
          >
            <Menu aria-hidden="true" className="h-5 w-5" />
          </button>
          <h1 className="truncate text-lg font-bold text-ink-900">{pageTitle}</h1>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-20 border-b border-ink-100 bg-white/95 backdrop-blur">
      <div className="flex min-h-20 items-start gap-3 px-4 py-4 sm:items-center sm:px-6 lg:px-8">
        <div className="lg:hidden">
          <button
            type="button"
            aria-label="Open navigation"
            className="focus-ring inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-ink-600 transition hover:bg-ink-100 hover:text-ink-900 lg:hidden"
            onClick={onMenuClick}
          >
            <Menu aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>
        <form
          className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row"
          onSubmit={handleSubmit}
        >
          <label className="relative min-w-0 flex-1">
            <span className="sr-only">Search movies</span>
            <Search
              aria-hidden="true"
              className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-500"
            />
            <input
              type="search"
              value={query}
              placeholder="Search movies..."
              className="focus-ring h-12 w-full rounded-lg border border-ink-200 bg-white pl-12 pr-4 text-sm font-medium text-ink-900 shadow-sm placeholder:text-ink-500"
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
          <Link
            to="/search"
            className="focus-ring inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-brand-600 px-4 text-sm font-bold text-white shadow-soft transition hover:bg-brand-700 sm:px-6"
          >
            <ListFilter aria-hidden="true" className="h-4 w-4" />
            <span className="hidden sm:inline">Filters</span>
          </Link>
        </form>
      </div>
    </header>
  );
}
