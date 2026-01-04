import { AnimationPageWrapper } from "../../../components/AnimationPageWrapper";
import "./SlidingBlocks.css";

const SlidingBlocks = () => {
  return (
    <AnimationPageWrapper title="Sliding Blocks">
      <div className="sliding-blocks">
        <span style={{ "--i": 10 } as React.CSSProperties}></span>
        <span style={{ "--i": 9 } as React.CSSProperties}></span>
        <span style={{ "--i": 8 } as React.CSSProperties}></span>
        <span style={{ "--i": 7 } as React.CSSProperties}></span>
        <span style={{ "--i": 6 } as React.CSSProperties}></span>
        <span style={{ "--i": 5 } as React.CSSProperties}></span>
        <span style={{ "--i": 4 } as React.CSSProperties}></span>
        <span style={{ "--i": 3 } as React.CSSProperties}></span>
        <span style={{ "--i": 2 } as React.CSSProperties}></span>
        <span style={{ "--i": 1 } as React.CSSProperties}></span>
      </div>
    </AnimationPageWrapper>
  );
};

export default SlidingBlocks;
