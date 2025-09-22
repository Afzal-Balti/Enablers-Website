import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./Components/Navbar/index";
import Home from "./Pages/Home";
import Service from "./Pages/Service";
import Footer from "./Components/Footer/index";
import Traning from "./Pages/Traning";

const App: React.FC = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/navbar" element={<Navbar />} />
          <Route path="/" element={<Home />} />
          <Route path="/service" element={<Service />} />
          <Route path="/footer" element={<Footer />} />
          <Route path="/traning" element={<Traning />} />
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
