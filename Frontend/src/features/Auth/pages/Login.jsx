import React, { useState } from "react";
import "../style/login.scss";
import { Link, useNavigate } from "react-router";
import FormData from "../components/FormData";
import { useAuth } from "../Hooks/useAuth";
import { Navigate } from "react-router";
const Login = () => {
  const { handeleLogin } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  async function handleSubmit(e) {
    e.preventDefault();
    await handeleLogin(username, email, password);
    navigate("/player");
  }

  return (
    <main>
      <div className="formContainer">
        <h1>Login</h1>
        <form onSubmit={handleSubmit}>
          <FormData
            placeholder={"Enter Username"}
            label={"Username:-"}
            type={"text"}
            value={username}
            set={setUsername}
          />

          <FormData
            placeholder={"Enter Email"}
            label={"Email:-"}
            type={"email"}
            value={email}
            set={setEmail}
          />

          <FormData
            placeholder={"Enter Password"}
            label={"Password:-"}
            type={"password"}
            value={password}
            set={setPassword}
          />

          <button className="primary-btn">Login</button>
          <p>
            Don't have an account ? <Link to="/register">SignUp</Link>
          </p>
        </form>
      </div>
    </main>
  );
};

export default Login;
