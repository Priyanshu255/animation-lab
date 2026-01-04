import { AnimationPageWrapper } from "../../../components/AnimationPageWrapper";
import "./SwingingPot.css";

const SwingingPot = () => {
  return (
    <AnimationPageWrapper title="Swinging Pot">
      <section className="swinging-pot-container">
        <div className="shadow"></div>
        <div className="bowl">
          <div className="liquid"></div>
        </div>
      </section>
    </AnimationPageWrapper>
  );
};

export default SwingingPot;
