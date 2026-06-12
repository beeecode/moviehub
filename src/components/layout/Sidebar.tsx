import { clsx } from "clsx";
import { Calendar, Home, Star, TrendingUp, X } from "lucide-react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { APP_NAME } from "../../lib/constants";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navItems = [
  {
    hash: "",
    icon: Home,
    label: "Home",
    to: "/",
    type: "home",
  },
  {
    hash: "#popular",
    icon: Star,
    label: "Popular",
    to: "/#popular",
    type: "section",
  },
  {
    hash: "#top-rated",
    icon: TrendingUp,
    label: "Top Rated",
    to: "/#top-rated",
    type: "section",
  },
  {
    hash: "#upcoming",
    icon: Calendar,
    label: "Upcoming",
    to: "/#upcoming",
    type: "section",
  },
];

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const location = useLocation();

  return (
    <>
      <button
        type="button"
        aria-label="Close navigation"
        className={clsx(
          "fixed inset-0 z-30 bg-ink-900/30 transition-opacity lg:hidden",
          isOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        onClick={onClose}
      />
      <aside
        className={clsx(
          "fixed left-0 top-0 z-40 flex h-dvh w-64 flex-col border-r border-ink-100 bg-white px-5 py-7 shadow-soft transition-transform lg:translate-x-0 lg:shadow-none",
          isOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex items-center justify-between">
          <NavLink to="/" className="focus-ring flex items-center gap-3 rounded-2xl">
            <span className="grid h-10 w-10 grid-cols-2 gap-1 rounded-xl bg-brand-600 p-2 shadow-soft">
              <span className="rounded-full bg-white" />
              <span className="rounded-full bg-white" />
              <span className="rounded-full bg-white" />
              <span className="rounded-full bg-white" />
            </span>
            <span className="text-lg font-black tracking-normal text-ink-900">
              {APP_NAME}
            </span>
          </NavLink>
          <button
            type="button"
            aria-label="Close navigation"
            className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-xl text-ink-500 transition hover:bg-ink-100 hover:text-ink-900 lg:hidden"
            onClick={onClose}
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>

        <nav aria-label="Primary navigation" className="mt-12 space-y-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              location.pathname === "/" &&
              (item.type === "home"
                ? location.hash === ""
                : location.hash === item.hash);

            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={onClose}
                aria-current={isActive ? "page" : undefined}
                className={clsx(
                  "focus-ring flex items-center gap-4 rounded-lg px-4 py-3 text-sm transition",
                  isActive
                    ? "bg-brand-600 font-bold text-white shadow-soft"
                    : "font-semibold text-ink-900 hover:bg-ink-100",
                )}
              >
                <Icon
                  aria-hidden="true"
                  className={clsx("h-5 w-5", isActive ? "text-white" : "text-ink-500")}
                />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* <div className="mt-auto rounded-2xl border border-ink-100 bg-ink-50 p-4">
          <p className="text-sm font-semibold text-ink-900">TMDB powered</p>
          <p className="mt-1 text-sm leading-6 text-ink-500">
            Add your access token in a local env file to load live movie data.
          </p>
        </div> */}
      </aside>
    </>
  );
}
