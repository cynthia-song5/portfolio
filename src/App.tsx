import { useState } from "react";
import { MotionConfig } from "framer-motion";
import FolderSplash from "@/components/FolderSplash";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Work from "@/components/Work";

const App = () => {
  const [opened, setOpened] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      {!opened && <FolderSplash onOpen={() => setOpened(true)} />}
      {opened && (
        <div id="top" className="animate-fade-in">
          <Nav />
          <main className="pt-16">
            <Hero />
            <About />
            <Experience />
            <Work />
          </main>
          <Footer />
        </div>
      )}
    </MotionConfig>
  );
};

export default App;
