<template>
  <canvas
    ref="canvasRef"
    class="snow"
    :class="{ 'snow--reading': isLongRead }"
    aria-hidden="true"
  />
</template>

<script setup lang="ts">
import { useDark, usePreferredReducedMotion } from "@vueuse/core";

// White disappears on parchment, so the light theme gets a deeper frost blue.
const SNOW_DARK = "255, 250, 243";
const SNOW_LIGHT = "92, 122, 160";

const canvasRef = ref<HTMLCanvasElement | null>(null);
const isDark = useDark({ initialValue: "light" });
const motion = usePreferredReducedMotion();
const route = useRoute();
// /links is printed on cream paper in both themes.
const color = computed(() =>
  isDark.value && route.path !== "/links" ? SNOW_DARK : SNOW_LIGHT,
);

// Profiles and articles: ease the snow behind the text so it stays readable.
const isLongRead = computed(() =>
  ["women-name", "articles-id"].includes(String(route.name)),
);

let snowfall: ReturnType<typeof startSnowfall> | null = null;

function stop() {
  snowfall?.stop();
  snowfall = null;
}

onMounted(() => {
  watch(
    motion,
    (preference) => {
      stop();
      if (preference === "reduce" || !canvasRef.value) return;
      snowfall = startSnowfall(canvasRef.value, color.value);
    },
    { immediate: true },
  );
});
watch(color, (next) => snowfall?.setColor(next));
onBeforeUnmount(stop);
</script>

<style scoped>
/* Behind everything: above the page colour, below all content. */
.snow {
  position: fixed;
  inset: 0;
  z-index: -1;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.snow--reading {
  opacity: 0.5;
}

/* With room either side of the column, only the column is softened. */
@media (min-width: 1024px) {
  .snow--reading {
    --quiet: rgba(0, 0, 0, 0.45);
    opacity: 1;
    mask-image: linear-gradient(
      90deg,
      #000 calc(50% - 34rem),
      var(--quiet) calc(50% - 30rem),
      var(--quiet) calc(50% + 30rem),
      #000 calc(50% + 34rem)
    );
  }
}

@media (prefers-reduced-motion: reduce) {
  .snow {
    display: none;
  }
}

@media print {
  .snow {
    display: none;
  }
}
</style>
