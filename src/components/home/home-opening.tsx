"use client";

import { useState } from "react";
import { RefreshCw } from "lucide-react";
import { ballSets } from "@/data/home";
import { HeroParts } from "./hero-parts";

/** Homepage opening. Tapping anywhere steps the balls through their sets; the button does the same from the keyboard. */
export function HomeOpening({ children }: { children: React.ReactNode }) {
  const [set, setSet] = useState(0);
  return (
    <HeroParts className="open" scene="home" onSet={setSet}>
      {children}
      <div className="ball-frame" aria-hidden="true" />
      <button type="button" className="ball-next" data-next-set aria-describedby="ball-words">
        <RefreshCw aria-hidden="true" size={16} style={{ transform: `rotate(${set * 180}deg)` }} />
        <span key={set}>{ballSets[set].name}</span>
        <small>Tap to change</small>
      </button>
      <p id="ball-words" className="sr" aria-live="polite">{ballSets[set].words.join(", ")}</p>
    </HeroParts>
  );
}
