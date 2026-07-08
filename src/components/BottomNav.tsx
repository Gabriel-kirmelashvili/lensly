import { NavLink } from "react-router-dom";
import { HomeIcon, SearchIcon, HeartIcon, UserIcon } from "./Icons";

const tabs = [
  { to: "/", label: "Home", Icon: HomeIcon },
  { to: "/search", label: "Discover", Icon: SearchIcon },
  { to: "/saved", label: "Saved", Icon: HeartIcon },
  { to: "/profile", label: "You", Icon: UserIcon },
];

export function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-1/2 z-40 w-full max-w-md -translate-x-1/2 px-4 pb-4">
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
                    isActive
                      ? "bg-white/90 text-ink shadow-lg"
                      : "text-white/60"
                  }`}
                >
                  <Icon className="h-5 w-5" filled={isActive} />
                </span>
                <span
                  className={`text-2xs font-medium tracking-wide ${
                    isActive ? "text-white" : "text-white/45"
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
