<template>
  <!-- One tile of the strand (4 swags, 12 bulbs) repeats across any width.
       The glow layers only animate opacity, so nothing repaints. -->
  <div class="lights" :class="{ 'lights--away': scrolled }" aria-hidden="true">
    <svg class="lights__layer" width="100%" height="30">
      <defs>
        <pattern
          id="festive-strand"
          :width="TILE"
          height="30"
          patternUnits="userSpaceOnUse"
        >
          <path :d="wire" class="lights__wire" />
          <g
            v-for="bulb in bulbs"
            :key="bulb.x"
            :transform="`translate(${bulb.x} ${bulb.y})`"
          >
            <rect x="-1.8" y="-1" width="3.6" height="3.6" rx="0.8" class="lights__cap" />
            <path
              d="M0,2.4 C3.4,3.6 3.6,8 0,11.6 C-3.6,8 -3.4,3.6 0,2.4 Z"
              :fill="bulb.color"
            />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="30" fill="url(#festive-strand)" />
    </svg>

    <svg
      v-for="phase in 2"
      :key="phase"
      class="lights__layer lights__glow"
      :class="`lights__glow--${phase}`"
      width="100%"
      height="30"
    >
      <defs>
        <pattern
          :id="`festive-glow-${phase}`"
          :width="TILE"
          height="30"
          patternUnits="userSpaceOnUse"
        >
          <template v-for="(bulb, i) in bulbs" :key="bulb.x">
            <g
              v-if="i % 2 === phase - 1"
              :transform="`translate(${bulb.x} ${bulb.y + 7})`"
            >
              <circle r="9" :fill="bulb.color" opacity="0.18" />
              <circle r="6" :fill="bulb.color" opacity="0.28" />
              <ellipse cx="-0.8" cy="-1" rx="0.9" ry="1.9" fill="#fff" opacity="0.85" />
            </g>
          </template>
        </pattern>
      </defs>
      <rect width="100%" height="30" :fill="`url(#festive-glow-${phase})`" />
    </svg>
  </div>
</template>

<script setup lang="ts">
import { useWindowScroll } from "@vueuse/core";

const SWAG = 116;
const SWAGS = 4;
const TILE = SWAG * SWAGS;
const COLORS = ["#c42020", "#d4a827", "#2d8a52", "#e3784a"];

const wire = Array.from(
  { length: SWAGS },
  (_, i) => `M${i * SWAG},0 q${SWAG / 2},20 ${SWAG},0`,
).join(" ");

// Three bulbs per swag, hung on the same curve the wire follows.
const bulbs = Array.from({ length: SWAGS * 3 }, (_, i) => {
  const t = ((i % 3) * 2 + 1) / 6;
  return {
    x: Math.round((Math.floor(i / 3) + t) * SWAG * 10) / 10,
    y: Math.round(40 * t * (1 - t) * 10) / 10,
    color: COLORS[i % COLORS.length],
  };
});

// The strand belongs to the top of the page. Once the reader scrolls it steps
// aside, so it never hangs over text or the sticky filter rows.
const { y } = useWindowScroll();
const scrolled = computed(() => y.value > 24);
</script>

<style scoped>
.lights {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  height: 30px;
  overflow: hidden;
  pointer-events: none;
  transition:
    opacity 0.3s ease,
    transform 0.3s ease;
}

.lights--away {
  opacity: 0;
  transform: translateY(-10px);
}

.lights__layer {
  position: absolute;
  inset: 0;
  display: block;
}

.lights__wire {
  fill: none;
  stroke: var(--text-muted);
  stroke-width: 1.2;
}

.lights__cap {
  fill: var(--text-secondary);
}

.lights__glow {
  animation: festive-twinkle 3.6s ease-in-out infinite;
}

.lights__glow--2 {
  animation-delay: -1.8s;
}

@keyframes festive-twinkle {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .lights {
    transition: none;
  }

  .lights__glow {
    animation: none;
  }
}

@media print {
  .lights {
    display: none;
  }
}
</style>
