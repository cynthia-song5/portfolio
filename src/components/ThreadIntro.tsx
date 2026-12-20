import { THREAD_PATH } from "./threadPath";

// Opening animation: a thread draws across the screen, then the screen
// splits along it to reveal the page. Timings live in index.css.
const ThreadIntro = () => (
  <div className="thread-intro" aria-hidden="true" data-testid="thread-intro">
    <div className="thread-intro-half thread-intro-top" />
    <div className="thread-intro-half thread-intro-bottom" />
    <svg viewBox="0 0 1280 200" fill="none">
      <path
        className="thread-ink"
        d={THREAD_PATH}
        pathLength={1}
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </div>
);

export default ThreadIntro;
