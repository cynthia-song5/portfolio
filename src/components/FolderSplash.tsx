import { useState } from "react";
import folderIcon from "@/assets/folder-icon.png";

export const FOLDER_OPEN_MS = 800;

// The old "click me" opening screen. Not used right now (ThreadIntro replaced
// it); kept so it can be brought back by rendering it in App.
interface FolderSplashProps {
  onOpen: () => void;
}

const FolderSplash = ({ onOpen }: FolderSplashProps) => {
  const [opening, setOpening] = useState(false);

  const open = () => {
    if (opening) return;
    setOpening(true);
    window.setTimeout(onOpen, FOLDER_OPEN_MS);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-background transition-opacity duration-700 ${
        opening ? "pointer-events-none opacity-0" : ""
      }`}
    >
      <button
        type="button"
        onClick={open}
        aria-label="open portfolio"
        className={`rounded-2xl transition-transform duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 ${
          opening ? "animate-folder-open" : "hover:scale-110"
        }`}
      >
        <img src={folderIcon} alt="" draggable={false} className="h-auto w-48 grayscale md:w-56 lg:w-64" />
      </button>
      <p aria-hidden="true" className="mt-6 animate-pulse text-lg font-medium text-muted-foreground">
        click me
      </p>
    </div>
  );
};

export default FolderSplash;
