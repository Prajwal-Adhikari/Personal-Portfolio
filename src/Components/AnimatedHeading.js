
import React, { useEffect, useState } from "react";
import "../styles/AnimatedHeading.css";

const MATRIX_CHARS =
  "アイウエオカキクケコサシスセソタチツテトナニヌネノ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ#$%&*+-<>";

const randomChar = () =>
  MATRIX_CHARS[Math.floor(Math.random() * MATRIX_CHARS.length)];

const AnimatedHeading = () => {
  const words = ["Prajwal", "Adhikari"];
  const text = words.join(" ");
  const ticksPerCharacter = 2;
  const totalTicks = text.length * ticksPerCharacter;

  const [frame, setFrame] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setFrame(totalTicks);
      return;
    }

    let tick = 0;

    const interval = setInterval(() => {
      tick++;
      setFrame(Math.min(tick, totalTicks));

      if (tick >= totalTicks) {
        clearInterval(interval);
      }
    }, 28);

    return () => clearInterval(interval);
  }, [totalTicks]);

  const renderWord = (word, startIndex) => (
    <span className="matrix-heading__line">
      {Array.from(word).map((char, index) => {
        const resolved = startIndex + index < Math.floor(frame / ticksPerCharacter);

        return (
          <span
            key={index}
            className={`matrix-heading__char ${
              resolved ? "is-resolved" : "is-decoding"
            }`}
          >
            {resolved ? char : randomChar()}
          </span>
        );
      })}
    </span>
  );

  return (
    <div className="matrix-container">
      <h1 className="matrix-heading" aria-label="Prajwal Adhikari">
        {renderWord("Prajwal", 0)}
        {renderWord("Adhikari", 8)}
      </h1>

     {frame >= totalTicks && (
  <div className="matrix-status">
    <span className="matrix-cursor">▌</span> SYSTEM READY
  </div>
)}
    </div>
  );
};

export default AnimatedHeading;
