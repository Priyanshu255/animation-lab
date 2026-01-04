import { AnimationGrid } from "./components/AnimationGrid";
import { Card } from "./components/Card";
import { Footer } from "./components/Footer";
import { HeroSection } from "./components/HeroSection";
import Navbar from "./components/Navbar";
import { Section } from "./components/Section";
import { cssAnimations } from "./data/data";

const Home = () => {
  return (
    <>
      <Navbar />
      <HeroSection />
      <Section
        title="CSS Animations"
        description="Pure CSS experiments focusing on layout, timing, and browser rendering."
      >
        <AnimationGrid>
          {cssAnimations.map((animation) => (
            <Card
              key={animation.title}
              title={animation.title}
              tech={animation.tech}
              posterSrc={animation.posterSrc}
              videoSrc={animation.videoSrc}
            />
          ))}
        </AnimationGrid>
      </Section>

      {/* <Section
        title="JavaScript Interactions"
        description="DOM-driven interactions using events and browser APIs."
      >
        <AnimationGrid>
          {jsAnimations.map((animation) => (
            <Card
              key={animation.title}
              title={animation.title}
              tech={animation.tech}
              posterSrc={animation.posterSrc}
              videoSrc={animation.videoSrc}
            />
          ))}
        </AnimationGrid>
      </Section>

      <Section
        title="React Animations"
        description="State-driven motion and component-based interaction patterns."
      >
        <AnimationGrid>
          <Card
            title="Magnetic Button"
            tech="React"
            posterSrc="/previews/ink-cursor.jpg"
            videoSrc="/previews/ink-cursor.mp4"
          />
        </AnimationGrid>
      </Section> */}
      <Footer />
    </>
  );
};

export default Home;
