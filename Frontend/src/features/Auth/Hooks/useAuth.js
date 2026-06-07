import { useContext, useEffect, useEffectEvent } from "react";
import { AuthContext } from "../auth.context";
import { login, logout, register, getme } from "../services/auth.api";

export const useAuth = () => {
  const context = useContext(AuthContext);
  const { user, setUser, loading, setLoading } = context;
  const handeleRegister = async (username, email, password) => {
    setLoading(true);
    const response = await register(username, email, password);
    setUser(response.user);

    setLoading(false);
  };

  const handeleLogin = async (username, email, password) => {
    setLoading(true);
    const response = await login(username, email, password);
    setUser(response.user);

    setLoading(false);
  };

  const handeleGetme = async () => {
    setLoading(true);
    const response = await getme();
    setUser(response.user);

    setLoading(false);
  };

  const handeleLogout = async () => {
    setLoading(true);
    const response = await logout();
    setUser(response.user);

    setLoading(false);
  };

  useEffect(() => {
    handeleGetme();
  }, []);

  return {
    user,
    loading,
    handeleRegister,
    handeleLogin,
    handeleGetme,
    handeleLogout,
  };
};
