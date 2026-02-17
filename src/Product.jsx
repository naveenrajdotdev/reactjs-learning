import { useState } from "react";

export default function InputMirror() {
  const [input, setInput] = useState({
    name: "",
    price: 0,
    quantity: 0,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInput({ ...input, [name]: value });
  };

  return (
    <div style={{ padding: "20px" }}>
      <p>
        Name{" "}
        <input
          type="text"
          name="name"
          placeholder="Type something"
          value={input.name}
          onChange={handleChange}
        />
      </p>

      <p>
        Price{" "}
        <input
          type="number"
          name="price"
          placeholder="Type something"
          value={input.price}
          onChange={handleChange}
        />
      </p>

      <p>
        Quantity{" "}
        <input
          type="number"
          name="quantity"
          placeholder="Type something"
          value={input.quantity}
          onChange={handleChange}
        />
      </p>
      <h1>{input.name}</h1>
      <h1>{input.price}</h1>
      <h1>{input.quantity}</h1>
    </div>
  );
}
