import { NavLink } from "react-router-dom";
import { HomeIcon, SearchIcon, HeartIcon, UserIcon } from "./Icons";

const tabs = [
  { to: "/", label: "Home", Icon: HomeIcon },
  { to: "/search", label: "Discover", Icon: SearchIcon },
  { to: "/saved", label: "Saved", Icon: HeartIcon },
  { to: "/profile", label: "You", Icon: UserIcon },
];

/* Desktop / laptop: slim top bar */
export function TopNav() {
  return (
    <header className="sticky top-0 z-40 hidden border-b border-white/10 bg-ink/95 md:block">
      <div className="mx-auto flex h-16 max-w-content items-center justify-between px-8">
        <NavLink to="/" className="text-lg font-semibold tracking-tight">
          Lensly<span className="text-white/40">.</span>
        </NavLink>
        <nav className="flex items-center gap-1">
          {tabs.map(({ to, label, Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className="active-press flex items-center gap-2 rounded-full px-4 py-2 text-sm"
            >
              {({ isActive }) => (
                <span
                  className={`flex items-center gap-2 transition-colors ${
                    isActive ? "text-white" : "text-white/45 hover:text-white/75"
                  }`}
                >
                  <Icon className="h-4 w-4" filled={isActive} />
                  {label}
                </span>
              )}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

/* Phone: bottom tab bar */
export function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-1/2 z-40 w-full max-w-md -translate-x-1/2 px-4 pb-4 md:hidden">
      <div className="glass-strong flex items-center justify-around rounded-full px-2 py-2.5">
        {tabs.map(({ to, label, Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            className="active-press flex flex-1 flex-col items-center gap-0.5"
          >
            {({ isActive }) => (
              <>
                <span
                  className={`flex h-9 w-14 items-center justify-center rounded-full transition-all ${
                    isActive ? "bg-white text-ink" : "text-white/55"
                  }`}
                >
                  <Icon className="h-5 w-5" filled={isActive} />
                </span>
                <span
                  className={`text-2xs font-medium tracking-wide ${
                    isActive ? "text-white" : "text-white/40"
                  }`}
                >
                  {label}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
