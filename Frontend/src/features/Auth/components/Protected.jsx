import React from "react";
import { Navigate, useNavigate } from "react-router";
import { useAuth } from "../Hooks/useAuth";

const Protected = ({ children }) => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  if (loading) {
    return <h1>loading...</h1>;
  }

  if (!user) {
    navigate("/login");
  }

  return children;
};

export default Protected;
