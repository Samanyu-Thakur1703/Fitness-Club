import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

// Wraps every page (except the splash screen) with the header and footer.
// <Outlet /> is where React Router renders the current page.
export default function Layout() {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
}
