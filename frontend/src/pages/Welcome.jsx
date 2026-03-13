import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Welcome = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      navigate("/login");
      return;
    }
    const user = JSON.parse(storedUser);
    if (user.role === "admin") navigate("/admin");
    else if (user.role === "manager") navigate("/manager");
    else navigate("/projects");
  }, [navigate]);

  return null;
};

export default Welcome;
