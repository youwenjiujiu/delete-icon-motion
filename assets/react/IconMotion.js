import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
} from "react";
import "../web-component/icon-motion.js";

const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export const IconMotion = forwardRef(function IconMotion(
  {
    accent,
    autoplay = false,
    background,
    bar,
    className,
    duration,
    foreground,
    label,
    light,
    loop = false,
    muted,
    onMotionComplete,
    onMotionLoop,
    onMotionPause,
    onMotionPlay,
    onMotionReady,
    onMotionSeek,
    paused = false,
    presentation = "inline",
    reducedMotion,
    resultLabel,
    secondaryLabel,
    shadow,
    style,
    tertiaryLabel,
    ...rest
  },
  forwardedRef,
) {
  const elementRef = useRef(null);
  useImperativeHandle(forwardedRef, () => elementRef.current, []);

  useBrowserLayoutEffect(() => {
    const element = elementRef.current;
    if (!element) return undefined;
    const listeners = {
      "motion-complete": onMotionComplete,
      "motion-loop": onMotionLoop,
      "motion-pause": onMotionPause,
      "motion-play": onMotionPlay,
      "motion-ready": onMotionReady,
      "motion-seek": onMotionSeek,
    };
    for (const [name, handler] of Object.entries(listeners)) {
      if (handler) element.addEventListener(name, handler);
    }
    return () => {
      for (const [name, handler] of Object.entries(listeners)) {
        if (handler) element.removeEventListener(name, handler);
      }
    };
  }, [
    onMotionComplete,
    onMotionLoop,
    onMotionPause,
    onMotionPlay,
    onMotionReady,
    onMotionSeek,
  ]);

  return React.createElement("icon-motion", {
    ...rest,
    ref: elementRef,
    className,
    style,
    accent,
    autoplay: autoplay ? "" : "false",
    background,
    bar,
    duration: duration == null ? undefined : String(duration),
    foreground,
    label,
    light,
    loop: loop ? "" : "false",
    muted,
    paused: paused ? "" : undefined,
    presentation,
    "reduced-motion": reducedMotion,
    "result-label": resultLabel,
    "secondary-label": secondaryLabel,
    shadow,
    "tertiary-label": tertiaryLabel,
  });
});

IconMotion.displayName = "IconMotion";

export default IconMotion;
