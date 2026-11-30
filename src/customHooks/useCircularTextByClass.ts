
"use client"
import { useEffect } from "react";

export function useCircularTextByClass(className: string, enabled: boolean = true, degreeStep: number = 13) {
  useEffect(() => {
    if (!enabled) return;

    const container = document.querySelector(`.${className} .text`);
    if (container) {
      const text = container.textContent || "";
      container.innerHTML = text
        .split("")
        .map(
          (char, i) =>
            `<span style="transform:rotate(${i * degreeStep}deg)">${char}</span>`
        )
        .join("");
    }
  }, [className, enabled, degreeStep]);
}
