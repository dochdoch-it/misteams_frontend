import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "../pages/Login";
import About from "../pages/About";
import Home from "../pages/Home";
import Contact from "../pages/Contact";
import Product from "../product/OrderSummary";
import ProductListing from "../product/ProductList";
import RegisterForm from "../pages/Register";


const AppRouter: React.FC = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<About />} />
    <Route path="/contact" element={<Contact />} />
    <Route path="/login" element={<Login />} />
    <Route path="/product-tracking" element={<Product />} />
    <Route path="/product-list" element={<ProductListing />} />
    <Route path="/register" element={<RegisterForm />} />
  </Routes>
);

export default AppRouter;
