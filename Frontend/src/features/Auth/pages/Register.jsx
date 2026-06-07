import React, { useState } from "react";
import "../style/register.scss";
import { Link, useNavigate } from "react-router";
import FormData from "../components/FormData";
import { useAuth } from "../Hooks/useAuth";
import { Navigate } from "react-router";
const Register = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { handeleRegister } = useAuth();
  async function handleSubmit(e) {
    e.preventDefault();
    await handeleRegister(username, email, password);
    navigate("/player");
  }

  return (
    <main>
      <div className="formContainer">
        <h1>Sign-up</h1>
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

          <button className="primary-btn">SignUp</button>
          <p>
            Already have an account ? <Link to="/login">Login</Link>
          </p>
        </form>
      </div>
    </main>
  );
};

export default Register;
