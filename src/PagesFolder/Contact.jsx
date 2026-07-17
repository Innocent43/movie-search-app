import React, { useState } from "react";
import { NavLink } from "react-router-dom";

function Contact() {
  const [input, setinput] = useState("");
  const submit = (e) => {
    e.preventDefault();
    setinput("");
  };
  return (
    <div className="contact">
      <h2>Contact us</h2>
      <form onSubmit={submit}>
        <p>Tell us more and we'll find the best solution for you</p>
        <div>
          <input
            type="text"
            value={input}
            onChange={(e) => setinput(e.target.value)}
          />
          <button>Submit</button>
        </div>
      </form>
      <section>
        <h4>Quick Links</h4>
        <NavLink>Reset password</NavLink>
        <NavLink>Get help signing in</NavLink>
        <NavLink>Update email</NavLink>
        <NavLink>Update payment method</NavLink>
        <NavLink>Request TV shows or movies</NavLink>
      </section>
    </div>
  );
}

export default Contact;
