import {
  defineComponent,
  h,
  onBeforeUnmount,
  onMounted,
  ref,
} from "vue";
import "../web-component/icon-motion.js";

export const IconMotion = defineComponent({
  name: "IconMotion",
  inheritAttrs: false,
  props: {
    accent: String,
    autoplay: { type: Boolean, default: false },
    background: String,
    bar: String,
    duration: Number,
    foreground: String,
    label: String,
    light: String,
    loop: { type: Boolean, default: false },
    muted: String,
    paused: { type: Boolean, default: false },
    presentation: { type: String, default: "inline" },
    reducedMotion: String,
    resultLabel: String,
    secondaryLabel: String,
    shadow: String,
    tertiaryLabel: String,
  },
  emits: [
    "motion-complete",
    "motion-loop",
    "motion-pause",
    "motion-play",
    "motion-ready",
    "motion-seek",
  ],
  setup(props, { attrs, emit, expose }) {
    const element = ref(null);
    const eventNames = [
      "motion-complete",
      "motion-loop",
      "motion-pause",
      "motion-play",
      "motion-ready",
      "motion-seek",
    ];
    const handlers = Object.fromEntries(
      eventNames.map((name) => [name, (event) => emit(name, event)]),
    );

    onMounted(() => {
      for (const name of eventNames) {
        element.value?.addEventListener(name, handlers[name]);
      }
    });
    onBeforeUnmount(() => {
      for (const name of eventNames) {
        element.value?.removeEventListener(name, handlers[name]);
      }
    });

    expose({
      element,
      play: () => element.value?.play(),
      pause: () => element.value?.pause(),
      restart: () => element.value?.restart(),
      seek: (milliseconds) => element.value?.seek(milliseconds),
      setProgress: (progress) => element.value?.setProgress(progress),
    });

    return () => h("icon-motion", {
      ...attrs,
      ref: element,
      accent: props.accent,
      autoplay: props.autoplay ? "" : "false",
      background: props.background,
      bar: props.bar,
      duration: props.duration == null ? undefined : String(props.duration),
      foreground: props.foreground,
      label: props.label,
      light: props.light,
      loop: props.loop ? "" : "false",
      muted: props.muted,
      paused: props.paused ? "" : undefined,
      presentation: props.presentation,
      "reduced-motion": props.reducedMotion,
      "result-label": props.resultLabel,
      "secondary-label": props.secondaryLabel,
      shadow: props.shadow,
      "tertiary-label": props.tertiaryLabel,
    });
  },
});

export default IconMotion;
