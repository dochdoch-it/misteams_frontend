<<<<<<< HEAD
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
=======
import React from "react";
import { BrowserRouter } from "react-router-dom";
import ReactDOM from "react-dom/client";
import AppRouter from "./router/AppRouter";
import { Layout } from "antd";
import "antd/dist/reset.css";
import "./index.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

const { Content } = Layout;

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <ScrollToTop />
      <Layout style={{ minHeight: "100vh" }}>
        <Navbar />
        <Content style={{ minHeight: "80vh" }}>
          <AppRouter />
        </Content>
        <Footer />
      </Layout>
    </BrowserRouter>
  </React.StrictMode>
);
>>>>>>> ca7d355 (new from Rathana)
