import { Outlet, useLocation } from "react-router-dom";
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";

export default function Layout() {
  const location = useLocation();

  const hideLayout =
    location.pathname.startsWith("/admin") ||
    location.pathname.startsWith("/st-admin-dashboard") ||
    location.pathname.startsWith("/exam/main") ||
    location.pathname.startsWith("/congrats") ||
    location.pathname.startsWith("/terms/privacy-policy") ||
    location.pathname.startsWith("/terms/terms-and-conditions") ||
    location.pathname.startsWith("/terms/refund-policy") 


  return (
    <div className="max-w-[1600px] mx-auto">
      {!hideLayout && <Header />}

      <main
        className={`${
          !hideLayout ? "pt-[70px]" : ""
        } min-h-[calc(100vh-120px)]`}
      >
        <Outlet />
      </main>

      {!hideLayout && <Footer />}
    </div>
  );
}
