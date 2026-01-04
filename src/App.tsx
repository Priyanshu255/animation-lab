import { Routes, Route } from "react-router-dom";
import Home from "./Home";
import SwingingPot from "./animations/css/swingingPot/SwingingPot";
import RotatingRing from "./animations/css/rotatingRing/RotatingRing";
import RotatingCube from "./animations/css/rotatingCube/RotatingCube";
import SlidingBlocks from "./animations/css/slidingBlocks/SlidingBlocks";
import HoverTheCubes from "./animations/css/hoverTheCubes/HoverTheCubes";
import Hoverboard from "./animations/javaScript/hoverboard/Hoverboard";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/animation/swinging-pot" element={<SwingingPot />} />
      <Route path="/animation/rotating-ring" element={<RotatingRing />} />
      <Route path="/animation/rotating-cube" element={<RotatingCube />} />
      <Route path="/animation/sliding-blocks" element={<SlidingBlocks />} />
      <Route path="/animation/hover-the-cubes" element={<HoverTheCubes />} />
      <Route path="/animation/hoverboard" element={<Hoverboard />} />
    </Routes>
  );
}

export default App;
