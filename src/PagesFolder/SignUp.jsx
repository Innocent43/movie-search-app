import React from "react";
import { useState } from "react";
import { Link } from "react-router-dom";

function SignUp() {
  const [text, setText] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handelsm = (e) => {
    e.preventDefault();
    if (!text || text.length < 3) return setError("name must be more than 3");
    if (!emailRegex.test(email)) return setError("invalid email");
    setEmail("");
    setError("");
    setText("");
    alert("logged successfully");
  };
  return (
    <div className="signIndiv">
      <form onSubmit={handelsm}>
        <input
          type="text"
          placeholder="Enter your name"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        {error && <p style={{ color: "red" }}>{error}</p>}
        <button type="submit">Continue</button>
      </form>
      <Link to="/signIn" style={{ color: "purple" }}>
        Sign Up
      </Link>
    </div>
  );
}

export default SignUp;
