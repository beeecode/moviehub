import { Link } from "react-router-dom";
import { EmptyState } from "../components/common/EmptyState";

export function NotFoundPage() {
  return (
    <div className="page-shell">
      <EmptyState
        title="Page not found"
        description="The route you opened does not exist in the MovieHub dashboard."
        action={
          <Link
            to="/"
            className="focus-ring inline-flex h-10 items-center justify-center rounded-xl bg-brand-600 px-4 text-sm font-semibold text-white shadow-soft transition hover:bg-brand-700"
          >
            Go home
          </Link>
        }
      />
    </div>
  );
}
