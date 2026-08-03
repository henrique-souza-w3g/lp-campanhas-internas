import { MotionConfig } from "motion/react";
import "./app.css";
import About from "./components/About";
import Footer from "./components/Footer";
import TiposViolencia from "./components/TiposViolencia";
import WeHelpYou from "./components/WeHelpYou";
import Welcome from "./components/Welcome";

export function App() {
  // "user": quem pediu menos animação no sistema recebe só o fade, sem movimento
  return (
    <MotionConfig reducedMotion="user">
      <main className="container">
        <Welcome />
        <WeHelpYou />
        <TiposViolencia />
        <About />
      </main>
      <Footer />
    </MotionConfig>
  );
}
