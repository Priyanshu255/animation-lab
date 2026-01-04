import { useEffect } from "react";
import { AnimationPageWrapper } from "../../../components/AnimationPageWrapper";
import "./Hoverboard.css";
// import "./hoverboard.js";

const Hoverboard = () => {
  useEffect(() => {
    const container = document.getElementById("hoverboard-container");
    const colors = ["blue", "yellow", "red", "orange", "green"];
    const SQUARES = 500;

    for (let i = 0; i < SQUARES; i++) {
      const square = document.createElement("div");
      square.classList.add("hoverboard-square");

      square.addEventListener("mouseover", () => setColor(square));
      square.addEventListener("mouseout", () => removeColor(square));

      if (container) container.appendChild(square);
    }

    function setColor(element: any) {
      const color = getRandomColor();
      //console.log(color)
      element.style.background = color;
      element.style.boxShadow = `0 0 2px ${color}, 0 0 10px ${color}`;
    }

    function removeColor(element: any) {
      element.style.background = "#1d1d1d";
      element.style.boxShadow = `0 0 2px #000`;
    }

    function getRandomColor() {
      return colors[Math.floor(Math.random() * colors.length)];
    }
  }, []);
  return (
    <AnimationPageWrapper title="Hoverboard">
      <div className="hoverboard-container" id="hoverboard-container"></div>
    </AnimationPageWrapper>
  );
};

export default Hoverboard;
