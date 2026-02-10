import { useState } from "react";

export default function InputMirror() {
  const [text, setText] = useState("");

  return (
    <div style={{ padding: "20px" }}>
      <input
        type="text"
        placeholder="Type something"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <h1>{text}</h1>
    </div>
  );
}
