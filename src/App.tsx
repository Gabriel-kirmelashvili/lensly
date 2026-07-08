import { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Outlet,
  useLocation,
} from "react-router-dom";
import { BottomNav } from "./components/BottomNav";
import { Home } from "./pages/Home";
import { Search } from "./pages/Search";
import { Saved } from "./pages/Saved";
import { Profile } from "./pages/Profile";
import { CreatorProfile } from "./pages/CreatorProfile";
import { Booking } from "./pages/Booking";

function ScrollTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    document.getElementById("scroll-area")?.scrollTo({ top: 0 });
  }, [pathname]);
  return null;
}

function TabLayout() {
  return (
    <>
      <Outlet />
      <BottomNav />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="aurora" />
      <div
        id="scroll-area"
        className="no-scrollbar mx-auto h-screen max-w-md overflow-y-auto"
      >
        <ScrollTop />
        <Routes>
          <Route element={<TabLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/search" element={<Search />} />
            <Route path="/saved" element={<Saved />} />
            <Route path="/profile" element={<Profile />} />
          </Route>
          <Route path="/creator/:id" element={<CreatorProfile />} />
          <Route path="/book/:id" element={<Booking />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
