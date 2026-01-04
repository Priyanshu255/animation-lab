import { AnimationPageWrapper } from "../../../components/AnimationPageWrapper";
import "./RotatingCube.css";

const RotatingCube = () => {
  return (
    <AnimationPageWrapper title="Rotating Cube">
      <div className="rotating-cube">
        <div className="top"></div>
        <div>
          <span style={{ "--i": 0 } as React.CSSProperties}></span>
          <span style={{ "--i": 1 } as React.CSSProperties}></span>
          <span style={{ "--i": 2 } as React.CSSProperties}></span>
          <span style={{ "--i": 3 } as React.CSSProperties}></span>
        </div>
      </div>
    </AnimationPageWrapper>
  );
};

export default RotatingCube;
