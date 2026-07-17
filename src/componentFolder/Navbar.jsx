import React, { useState } from "react";
import { Link } from "react-router-dom";
import { NavLink } from "react-router-dom";
import App from "../App";
import { GiHamburgerMenu } from "react-icons/gi";

function Navbar({ active, showToggle }) {
  return (
    <section className="navbar-sec">
      <GiHamburgerMenu onClick={showToggle} className="toggle" />
      <div className={active ? "navbar open" : "navbar"}>
        <h3 className="noneMobile">ZYVEN MOVIE PLATFORM</h3>
        <nav>
          <p className="close" onClick={showToggle}>
            x
          </p>

          <NavLink to="/" onClick={showToggle}>
            Home
          </NavLink>

          <NavLink to="/about" onClick={showToggle}>
            About
          </NavLink>
          <NavLink to="/contact" onClick={showToggle}>
            Contact
          </NavLink>

          <NavLink to="/signup" onClick={showToggle}>
            SignUp
          </NavLink>
          <NavLink to="/signin" onClick={showToggle}>
            SignIn
          </NavLink>
        </nav>
      </div>
    </section>
  );
}

export default Navbar;
