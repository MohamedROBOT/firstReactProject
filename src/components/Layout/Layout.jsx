import React from "react";
import styles from "./Layout.module.css";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
export default function Layout() {

  let currentPath = useLocation();

  let backGroundPath = {
    '/': '#1ABC9C',
    '/about': '#1ABC9C',
    '/portfolio': '#fff',
    '/contact': '#fff'
  }

  let backGroundColor = backGroundPath[currentPath.pathname];

  return (
    <div className="d-flex flex-column min-vh-100 justify-content-between" style={{'backgroundColor': backGroundColor}}>
      <Navbar />
      <div className="flex-grow-1">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}
