import { useEffect, useRef, useState, type RefObject } from 'react';

// Steps through `times` (ms per step) again and again while `ref` is on screen.
// `times` must be a constant defined outside the component.
export function useLoop(ref: RefObject<HTMLElement>, times: readonly number[], enabled = true) {
  const [step, setStep] = useState(0);
  const [run, setRun] = useState(0); // bumped on every jump, so the step restarts its full time
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const playing = enabled && inView && !paused;
  const left = useRef(0); // ms still to go in this step, so a pause resumes where it stopped

  // Start once 40% of the picture is on screen; stop only when it has fully left.
  useEffect(() => {
    if (!enabled) return;
    const observer = new IntersectionObserver((entries) => {
      const { isIntersecting, intersectionRatio } = entries[entries.length - 1];
      if (!isIntersecting) setInView(false);
      else if (intersectionRatio >= 0.4) setInView(true);
    }, { threshold: [0, 0.4] });
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, [ref, enabled]);

  // Off screen, rewind so the next visit starts from the first step.
  useEffect(() => {
    if (!inView && !paused) setStep(0);
  }, [inView, paused]);

  // Visitors who ask for less motion get the finished picture, standing still.
  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setPaused(true);
    setStep(times.length - 1);
  }, [times]);

  useEffect(() => {
    left.current = times[step];
  }, [step, run, times]);

  useEffect(() => {
    if (!playing) return;
    const began = performance.now();
    const t = setTimeout(() => setStep((step + 1) % times.length), left.current);
    return () => {
      clearTimeout(t);
      left.current -= performance.now() - began;
    };
  }, [playing, step, run, times]);

  return {
    step,
    run,
    playing,
    paused,
    toggle: () => setPaused(!paused),
    jump: (to: number) => { setStep(to); setRun(run + 1); },
  };
}
