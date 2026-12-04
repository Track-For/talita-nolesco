"use client";

import { useEffect, useRef } from "react";

const SPIN_DURATION = 3000;

/**
 * Gira o gradiente do botão enquanto ele está com hover ou foco e, ao sair,
 * volta suavemente para a posição inicial na mesma velocidade.
 */
export function useShineSpin<T extends HTMLElement = HTMLSpanElement>() {
  const gradientRef = useRef<T>(null);
  const spinAnimationRef = useRef<Animation | null>(null);
  const settleAnimationRef = useRef<Animation | null>(null);

  const startSpinning = () => {
    const gradient = gradientRef.current;
    if (!gradient || spinAnimationRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    settleAnimationRef.current?.cancel();
    settleAnimationRef.current = null;
    spinAnimationRef.current = gradient.animate(
      [{ transform: "rotate(0deg)" }, { transform: "rotate(360deg)" }],
      { duration: SPIN_DURATION, easing: "linear", iterations: Infinity },
    );
  };

  const settleAtStart = () => {
    const gradient = gradientRef.current;
    const spin = spinAnimationRef.current;
    if (!gradient || !spin) return;

    const currentTime =
      typeof spin.currentTime === "number" ? spin.currentTime : 0;
    const angle = ((currentTime % SPIN_DURATION) / SPIN_DURATION) * 360;
    spin.cancel();
    spinAnimationRef.current = null;
    settleAnimationRef.current?.cancel();

    const settle = gradient.animate(
      [{ transform: `rotate(${angle}deg)` }, { transform: "rotate(0deg)" }],
      {
        duration: Math.max((angle / 360) * SPIN_DURATION, 16),
        easing: "linear",
        fill: "forwards",
      },
    );
    settleAnimationRef.current = settle;
    void settle.finished.then(
      () => {
        if (settleAnimationRef.current === settle) {
          settle.cancel();
          settleAnimationRef.current = null;
        }
      },
      () => {},
    );
  };

  useEffect(
    () => () => {
      spinAnimationRef.current?.cancel();
      settleAnimationRef.current?.cancel();
    },
    [],
  );

  return {
    gradientRef,
    shineHandlers: {
      onMouseEnter: startSpinning,
      onMouseLeave: settleAtStart,
      onFocus: startSpinning,
      onBlur: settleAtStart,
    },
  };
}
