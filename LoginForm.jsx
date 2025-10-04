import React, { useState } from "react";

const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Logged in as: ${email}`);
  };

  return (
    <div className="right">
      <div className="login-card">
        <img src="ksksksksks.svg" alt="Logo" className="logo" />
        <h2>Welcome Back</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="you@yourmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="************"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" className="login-btn">Login</button>
        </form>
        <div className="divider">or</div>
        <button className="google-btn">
          <img src="https://www.svgrepo.com/show/355037/google.svg" alt="Google" />
          Continue with Google
        </button>
      </div>
    </div>
  );
};

export default LoginForm;
