
import { useEffect, useState } from "react";

function Preloader() {
  const [visible, setVisible] = useState(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    return !reducedMotion && !sessionStorage.getItem("portfolio-loaded");
  });

  useEffect(() => {
    if (!visible) return;

    const timer = setTimeout(() => {
      sessionStorage.setItem("portfolio-loaded", "true");
      setVisible(false);
    }, 1800);

    return () => clearTimeout(timer);
  }, [visible]);

  if (!visible) return null;

  return (
    <div className="loader-screen" role="status" aria-label="Loading portfolio">
      <div className="loader-content">
        <div className="loader-logo">
          MK<span>.</span>
        </div>

        <p className="loader-caption">
          BUILDING DIGITAL EXPERIENCES
        </p>

        <div className="loader-line">
          <span></span>
        </div>

        <div className="loader-bottom">
          <span>PORTFOLIO / 2026</span>
          <span>LOADING...</span>
        </div>
      </div>
    </div>
  );
}

export default Preloader;
