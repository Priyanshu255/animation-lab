import { AnimationPageWrapper } from "../../../components/AnimationPageWrapper";
import "./RotatingRing.css";

const RotatingRing = () => {
  return (
    <AnimationPageWrapper title="Rotating Ring">
      <div className="rotating-ring-container">
        <div className="loader">
          <span></span>
        </div>
        <div className="loader">
          <span></span>
        </div>
        <div className="loader">
          <i></i>
        </div>
        <div className="loader">
          <i></i>
        </div>
      </div>
    </AnimationPageWrapper>
  );
};

export default RotatingRing;
