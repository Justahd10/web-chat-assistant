import { useState, useEffect } from "react";

export default function useWindowWidth(maxWidth) {
  const mediaRole = window.matchMedia(`(max-width: ${maxWidth})`);
  const [widthMatches, setWidthMatches] = useState(mediaRole.matches);
  const checkWidth = () => setWidthMatches(mediaRole.matches);

  useEffect(() => {
    window.addEventListener("resize", checkWidth);

    return () => {
      window.removeEventListener("resize", checkWidth);
    };
  }, [widthMatches]);

  return { widthMatches };
}