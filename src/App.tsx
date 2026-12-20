import { useState } from "react";
import { MotionConfig } from "framer-motion";
import FolderSplash from "@/components/FolderSplash";
import ThemeToggle from "@/components/ThemeToggle";
import Intro from "@/components/Intro";
import Experience from "@/components/Experience";
import Work from "@/components/Work";
import Footer from "@/components/Footer";

const App = () => {
  const [opened, setOpened] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      {!opened && <FolderSplash onOpen={() => setOpened(true)} />}
      {opened && (
        <div className="animate-fade-in px-6 pb-20 pt-24">
          <div className="absolute right-4 top-4">
            <ThemeToggle />
          </div>
          <main className="mx-auto flex max-w-content flex-col gap-14">
            <Intro />
            <Experience />
            <Work />
            <Footer />
          </main>
        </div>
      )}
    </MotionConfig>
  );
};

export default App;
