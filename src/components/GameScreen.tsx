"use client";

import { useState, useEffect, useRef } from "react";
import { scenes } from "@/data/scenes";

export default function GameScreen() {
  const [currentSceneKey, setCurrentSceneKey] = useState("intro");
  const [displayedParagraphs, setDisplayedParagraphs] = useState<string[]>([]);
  const [displayedHint, setDisplayedHint] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const [inputValue, setInputValue] = useState("");

  const inputRef = useRef<HTMLInputElement>(null);
  const scene = scenes[currentSceneKey];

  useEffect(() => {
    let isCancelled = false;
    const sleep = (ms: number) => new Promise((res) => setTimeout(res, ms));

    const startTyping = async () => {
      await sleep(0);
      if (isCancelled) return;

      setIsTyping(true);
      setDisplayedParagraphs([]);
      setDisplayedHint("");
      setInputValue("");
      inputRef.current?.focus();

      for (let i = 0; i < scene.paragraphs.length; i++) {
        const line = scene.paragraphs[i];
        setDisplayedParagraphs((prev) => [...prev, ""]);

        for (let charIdx = 0; charIdx < line.length; charIdx++) {
          if (isCancelled) return;
          setDisplayedParagraphs((prev) => {
            const updated = [...prev];
            updated[i] = line.slice(0, charIdx + 1);
            return updated;
          });
          await sleep(12);
        }
      }

      for (let charIdx = 0; charIdx < scene.hint.length; charIdx++) {
        if (isCancelled) return;
        setDisplayedHint(scene.hint.slice(0, charIdx + 1));
        await sleep(12);
      }

      if (!isCancelled) {
        if (scene.nextScene && scene.autoNextDelay !== undefined) {
          await sleep(scene.autoNextDelay);
          if (!isCancelled && scenes[scene.nextScene]) {
            setCurrentSceneKey(scene.nextScene);
          }
          return;
        }

        setIsTyping(false);
        inputRef.current?.focus();
      }
    };

    startTyping();

    return () => {
      isCancelled = true;
    };
  }, [currentSceneKey, scene]);

  useEffect(() => {
    inputRef.current?.focus();
  }, [isTyping, currentSceneKey]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== "Enter") return;
    if (isTyping) return;

    const trimmed = inputValue.trim().replace(/\.$/, "");

    if (!trimmed) {
      if (scene.choices[""] && scenes[scene.choices[""]]) {
        setCurrentSceneKey(scene.choices[""]);
      }
      return;
    }

    const nextKey = scene.choices[trimmed];
    if (nextKey && scenes[nextKey]) {
      setCurrentSceneKey(nextKey);
    } else {
      const validCommands = Object.keys(scene.choices)
        .map((cmd) => (cmd === "" ? "Enter" : cmd))
        .join(" / ");

      setInputValue("");
      setDisplayedHint(
        `알 수 없는 명령어입니다: "${trimmed}"\n(${validCommands})`,
      );
    }
  };

  return (
    <section className="game-screen" onClick={() => inputRef.current?.focus()}>
      <div className="story-section amber-text">
        {displayedParagraphs.map((text, idx) => (
          <p key={idx}>{text}</p>
        ))}
      </div>

      <div className="bottom-section">
        <hr className="divider" />
        <p
          className="amber-text"
          style={{ whiteSpace: "pre-line", lineHeight: 1.5 }}
        >
          {displayedHint}
        </p>
        <hr className="divider" />
        <div className="input-bar">
          <span className="input-text">:&nbsp;</span>
          <input
            ref={inputRef}
            type="text"
            className="command-input"
            value={inputValue}
            onChange={(e) => {
              if (!isTyping) setInputValue(e.target.value);
            }}
            onKeyDown={handleKeyDown}
            autoFocus
            autoComplete="off"
          />
        </div>
      </div>
    </section>
  );
}
