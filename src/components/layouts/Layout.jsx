
import Footer from "../../pages/Footer";
import Navbar from "../../pages/Header";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <>
      <Navbar />
     <Outlet />
      <Footer />
    </>
  );
};

export default Layout;
