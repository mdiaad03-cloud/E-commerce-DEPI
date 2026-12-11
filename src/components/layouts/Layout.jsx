import { Outlet, ScrollRestoration } from "react-router";
import Footer from "./Footer";
import Header from "./Header";

function Layout() {
  // L4 => View
  return (
    <div className="flex min-h-screen flex-col font-sans">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </div>
  );
}

export default Layout;
