import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import NavbarMobile from "./NavbarMobile";
import Footer from "./Footer";
import CookieBanner from "./CookieBanner";

function Wrapper() {
  return (
    <div className="size-full relative">
      {/* <ScrollToTop /> */}
      <header className="sticky top-0 z-40">
        <div className="hidden lg:flex">
          <Navbar />
        </div>
        <div className="lg:hidden">
          <NavbarMobile />
        </div>
      </header>

      {/* Page content (Home, About, ...) renders here */}
      <main className="min-h-screen">
        <Outlet />
      </main>

      <Footer />
      <CookieBanner />
    </div>
  );
}

export default Wrapper;
