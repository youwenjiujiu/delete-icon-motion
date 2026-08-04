import type { DefineComponent } from "vue";

export interface IconMotionProps {
  accent?: string;
  autoplay?: boolean;
  background?: string;
  bar?: string;
  duration?: number;
  foreground?: string;
  label?: string;
  light?: string;
  loop?: boolean;
  muted?: string;
  paused?: boolean;
  presentation?: "inline" | "cinematic";
  reducedMotion?: "allow";
  resultLabel?: string;
  secondaryLabel?: string;
  shadow?: string;
  tertiaryLabel?: string;
}

export const IconMotion: DefineComponent<IconMotionProps>;
export default IconMotion;
