import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Greeting from "./Greeting.jsx";
import ToggleButton from "./ToggleButton.jsx";
import Counter from "./Counter.jsx";
import InputMirror from "./InputMirror.jsx";

function App() {
  return (
    <>
      <Greeting />
      <ToggleButton />
      <Counter />
      <InputMirror />
    </>
  );
}

export default App;
