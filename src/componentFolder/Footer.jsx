import React from "react";
import { NavLink } from "react-router-dom";

function Footer() {
  return (
    <div className="footer">
      <NavLink to="/contact">Questions? Contact us.</NavLink>
      <section>
        <nav>
          <NavLink>FAQ</NavLink>
          <NavLink>Investor Relations</NavLink>
          <NavLink>Privacy</NavLink>
          <NavLink>Speed Test</NavLink>
        </nav>

        <nav>
          <NavLink>Help Centers</NavLink>
          <NavLink>Jobs</NavLink>
          <NavLink>Cookie preferences</NavLink>
          <NavLink>Legal notices</NavLink>
        </nav>

        <nav>
          <NavLink>Accounts</NavLink>
          <NavLink>Ways to watch</NavLink>
          <NavLink>Corporate information</NavLink>
          <NavLink>Only on Zyven</NavLink>
        </nav>

        <nav>
          <NavLink>Media Center</NavLink>
          <NavLink>Terms of use</NavLink>
          <NavLink to="/contact">Contact Us</NavLink>
        </nav>
      </section>
    </div>
  );
}

export default Footer;
