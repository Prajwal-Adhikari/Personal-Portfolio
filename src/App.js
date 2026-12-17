
import { useEffect } from "react";
import "./App.css";

import Home from "./Pages/Home";

function App() {
  useEffect(() => {
    document.documentElement.dataset.type = "service";
    document.documentElement.dataset.radius = "sharp";
    document.documentElement.dataset.buttons = "block";
    document.documentElement.setAttribute("data-motion", "");
  }, []);

  return (
    <>
      <Home />
    </>
  );
}

export default App;
