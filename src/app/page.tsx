"use client";

import { useState, useEffect } from "react";
import GameScreen from "@/components/GameScreen";

export default function Home() {
  const [isStarted, setIsStarted] = useState(false);

  useEffect(() => {
    if (isStarted) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter") {
        setIsStarted(true);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isStarted]);

  if (isStarted) {
    return <GameScreen />;
  }

  return (
    <div
      className="game-screen start-screen-container"
      onClick={() => setIsStarted(true)}
      tabIndex={0}
      style={{ outline: "none" }}
    >
      <div className="title-area">
        <h1 className="main-title vhs-glow-text">
          두근두근
          <br />
          알리바이 대작전
        </h1>
      </div>

      <div className="start-btn-area">
        <button
          type="button"
          className="vhs-start-btn"
          onClick={(e) => {
            e.stopPropagation();
            setIsStarted(true);
          }}
        >
          [ START GAME ]
        </button>
      </div>
    </div>
  );
}
