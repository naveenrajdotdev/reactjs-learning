import { useState } from "react";

export default function ToggleButton() {

  const [isPassword, setIsPassword] = useState(true);


  const togglePassword = () => {
    setIsPassword(!isPassword);
  };

  return (
    <div style={{ padding: "20px" }}>
      <input
        type={isPassword ? "password" : "text"}
        placeholder="Enter password"
        style={{ padding: "5px", marginRight: "10px" }}
      />
      <button onClick={togglePassword}>
        {isPassword ? "Show" : "Hide"}
      </button>
    </div>
  );
}
