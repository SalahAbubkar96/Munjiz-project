// import Header from "./pages/Header";
// import Footer from "./pages/Footer";
// import About from "./components/Page/About";
// import Contact from "./components/Page/Contact";
// import HomePage from "./pages/Home";
// import ServicesCard from "./components/UI/ServicesCard";
// import Product from "./pages/Product";
// import IndustriesServe from "./components/UI/IndustriesServe";
// import TecSection from "./pages/TecSection";
// import {
//   Route,
//   createBrowserRouter,
//   createRoutesFromElements,
//   RouterProvider,
// } from "react-router-dom";

// const App = () => {
//   const router = createBrowserRouter(
//     createRoutesFromElements(
//       <Route>
//         <Route path="/" element={<App />} />
//         <Route path="/contact" element={<Contact />} />
//       </Route>
//     )
//   );
//   return <RouterProvider router={router} />;
// };

// export default App;
import Header from "./pages/Header";
import Footer from "./pages/Footer";
import About from "./components/Page/About";
import Contact from "./components/Page/Contact";
import HomePage from "./pages/Home";
import ServicesCard from "./components/UI/ServicesCard";
import Product from "./pages/Product";
import IndustriesServe from "./components/UI/IndustriesServe";
import TecSection from "./pages/TecSection";
import { Routes, Route } from "react-router-dom";
import ServiceDetails from "./contexts/ServiceDetails";

const App = () => {
  return (
    <>
       <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/service/:id" element={<ServiceDetails />} />
      </Routes>
      <Footer />
    </>
  );
};

export default App;
