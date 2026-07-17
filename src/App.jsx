import React from "react";
import VideoList from "./PagesFolder/Home";
import SignIn from "./PagesFolder/SignIn";
import "./App.css";
import SignUp from "./PagesFolder/SignUp";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import Navbar from "./componentFolder/Navbar";
import Home from "./PagesFolder/Home";
import About from "./PagesFolder/About";
import { useState } from "react";
import Footer from "./componentFolder/Footer";
import Contact from "./PagesFolder/Contact";
import { useEffect } from "react";
export default function App() {
  // toggle
  const [active, setActive] = useState(false);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "dark";
  });
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleLight = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };
  const showToggle = () => {
    setActive(!active);
  };
  return (
    <>
      <BrowserRouter>
        <Navbar active={active} showToggle={showToggle} />
        <Routes>
          <Route
            path="/"
            element={<Home showToggle={showToggle} toggleTheme={toggleLight} />}
          />
          <Route path="/SignUp" element={<SignUp />} />
          <Route path="/SignIn" element={<SignIn />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  );
}
