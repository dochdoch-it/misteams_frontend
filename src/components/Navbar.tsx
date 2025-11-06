<<<<<<< HEAD

function Navbar() {
  return (
    <div>
      <h1>Hello</h1>
      <p>Hello</p>
    </div>
  )
}

export default Navbar
=======
import React, { useState, useEffect } from "react";
import { Layout, Menu, Drawer, Button } from "antd";
import { Link } from "react-router-dom";
import { MenuOutlined, UserOutlined } from "@ant-design/icons";
import "./Navbar.css";

const { Header } = Layout;

const Navbar: React.FC = () => {
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // ✅ Detect scroll to toggle blur
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { key: "home", label: <Link to="/">Home</Link> },
    { key: "about", label: <Link to="/about">About</Link> },
    {
      key: "services",
      label: "Services",
      children: [
        {
          key: "service1",
          label: <Link to="/services/service1">website-development</Link>,
        },
        {
          key: "service2",
          label: <Link to="/services/service2">software-development</Link>,
        },
        {
          key: "service3",
          label: <Link to="/services/service3">mobile-app-evelopment</Link>,
        },
        {
          key: "service4",
          label: <Link to="/services/service4">network-implementation</Link>,
        },
        {
          key: "service5",
          label: <Link to="/services/service4">maintenance-services</Link>,
        },
      ],
    },
    {
      key: "products",
      label: "Products",
      children: [
        {
          key: "productlist",
          label: <Link to="/product-list">Product List</Link>,
        },
        {
          key: "tracking_products",
          label: <Link to="/product-tracking">Product Tracking</Link>,
        },
        {
          key: "product3",
          label: <Link to="/products/product3">Product 3</Link>,
        },
        {
          key: "product4",
          label: <Link to="/products/product4">Product 4</Link>,
        },
      ],
    },
    { key: "blog", label: <Link to="/blog">Blog</Link> },
    { key: "contact", label: <Link to="/contact">Contact</Link> },
    { key: "login", label: <Link to="/login">Login</Link> },
    {
      key: "signup",
      label: (
        <Button className="signup-btn">
          <Link to="/register">Sign Up</Link>
        </Button>
      ),
    },
  ];

  return (
    <>
      <Header
        style={{
          backgroundColor: isScrolled ? "rgba(255,255,255,0.8)" : "#fff",
          backdropFilter: isScrolled ? "blur(100px)" : "none", // ✅ Blur on scroll
          transition: "all 0.3s ease",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "0 40px",
          boxShadow: isScrolled
            ? "0 4px 12px rgba(0,0,0,0.1)"
            : "0 2px 8px rgba(0,0,0,0.08)",
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          zIndex: 1000,
        }}
      >
        {/* Brand */}
        <div
          style={{
            fontWeight: 700,
            fontSize: "24px",
            color: "#1677ff",
            letterSpacing: "1px",
            cursor: "pointer",
          }}
        >
          MISTEAMS
        </div>

        {/* Desktop Menu */}
        <div
          className="desktop-menu"
          style={{ display: "flex", alignItems: "center", gap: "20px" }}
        >
          <Menu
            mode="horizontal"
            items={menuItems}
            // popupClassName="submenu-right"
            style={{
              backgroundColor: "transparent",
              borderBottom: "none",
              fontWeight: 400,
              fontSize: "16px",
            }}
          />
          <Button
            type="text"
            icon={<UserOutlined style={{ fontSize: "18px" }} />}
          />
        </div>

        {/* Mobile Hamburger */}
        <Button
          className="mobile-menu-btn"
          type="text"
          icon={<MenuOutlined />}
          onClick={() => setDrawerVisible(true)}
          style={{ display: "none" }}
        />

        {/* Mobile Drawer */}
        <Drawer
          title="MISTEAMS"
          placement="right"
          closable
          onClose={() => setDrawerVisible(false)}
          open={drawerVisible}
        >
          <Menu mode="vertical" items={menuItems} />
        </Drawer>
      </Header>

      {/* ✅ Add margin below navbar so content doesn’t overlap */}
      <div style={{ marginTop: "60px", marginBottom: "10px" }}></div>
    </>
  );
};

export default Navbar;
>>>>>>> ca7d355 (new from Rathana)
