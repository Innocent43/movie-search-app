import React, { use, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link } from "react-router-dom";
// const navigate = useNavigate();

function SignIn() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [Password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showps, setShowps] = useState(false);
  const handlForm = (e) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!name || name.length < 3) {
      setError("Name must be at least 3 characters");
      return;
    }
    if (Password.length < 6) {
      setError("password must be at least 6 characters");
      return;
    }

    if (!emailRegex.test(email)) {
      return setError("Invalid email");
    }
    setEmail("");
    setName("");
    setPassword("");
    setError("");
    alert("success");
    navigate("/");
  };

  return (
    <section className="form-section">
      <h1>
        Enter info to sign in <br />{" "}
        <span>or get started with a new account.</span>
      </h1>
      <form onSubmit={handlForm}>
        <div className="inputsDiv">
          <input
            type="name"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            minLength={3}
          />
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <div className="password-div">
            <input
              type={showps ? "text" : "password"}
              placeholder="Enter password"
              value={Password}
              onChange={(e) => setPassword(e.target.value)}
              maxLength={6}
              minLength={6}
            />
            <span onClick={() => setShowps(!showps)}>
              {!showps ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>
          {error && (
            <p style={{ color: "#ef4444", fontSize: "1rem" }}>{error}</p>
          )}
        </div>
        <button type="submit">Continue</button>
      </form>
      <Link to="/SignUp">Sign Up</Link>
    </section>
  );
}

export default SignIn;
