import { useState } from "react";

function Greeting() {
  const [name, setName] = useState("");
  const [showName, setShowName] = useState("");

  const handleClick = () => {
    setShowName(name);
  };

  return (
    <>
      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={handleClick}>Submit</button>

      <h1>Hello, {showName}</h1>
    </>
  );
}

export default Greeting;
