import { useEffect } from "react";
import { useNavigate } from "react-router";
import { UseAuth } from "../contexts/AuthContext";
const Root = () => {
  const { user } = UseAuth();
  const navigate = useNavigate();
  useEffect(() => {
    if (user) {
      if (user.role === "admin") {
        navigate("/admin/dashboard");
      } else if (user.role === "pharmacist") {
        navigate("/pharmacist/dashboard");
      } else {
        navigate("/user/dashboard");
      }
    } else {
      navigate("/login");
    }
  }, [user, navigate]);
  return null;
};
export default Root;
