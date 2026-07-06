// src/App.js
import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/home";
import ContactPage from "./pages/contact";
import AboutUs from "./pages/about";

// Importing your newly designed pages
import Products from "./pages/products";
import Manufacturing from "./pages/manufacturing";
import Service from "./pages/service";
import Certificates from "./pages/certificates";
import Careers from "./pages/career";
import ProductDetailPage from "./pages/ProductDetail";

// 🚀 ScrollToTop Component: Instantly resets scroll position on route changes
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

function App() {
  return (
    <Router>
      {/* 🚀 Placed here inside the Router to capture route transitions */}
      <ScrollToTop />

      <div className="min-h-screen bg-white">
        <Navbar />

        <Routes>
          {/* Main Routing Architecture */}
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* Linked Core Business Pages */}
          <Route path="/products" element={<Products />} />
          <Route path="/product/:slug" element={<ProductDetailPage />} />
          <Route path="/manufacturing" element={<Manufacturing />} />
          <Route path="/service" element={<Service />} />
          <Route path="/career" element={<Careers />} />
          <Route path="/certificates" element={<Certificates />} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;