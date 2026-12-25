<template>
  <svg class="treeline" width="100%" height="34" aria-hidden="true">
    <defs>
      <pattern
        id="festive-treeline"
        width="420"
        height="34"
        patternUnits="userSpaceOnUse"
      >
        <path
          v-for="tree in trees"
          :key="tree.x"
          :d="PINE"
          :transform="`translate(${tree.x} 34) scale(${tree.scale})`"
          :opacity="tree.opacity"
        />
      </pattern>
    </defs>
    <rect width="100%" height="34" fill="url(#festive-treeline)" />
  </svg>
</template>

<script setup lang="ts">
// Three tiers of branches, drawn from the foot of the trunk upwards.
const PINE =
  "M0,-32 L7,-21 L4,-21 L10,-12 L6,-12 L13,-2 L2,-2 L2,0 L-2,0 L-2,-2 L-13,-2 L-6,-12 L-10,-12 L-4,-21 L-7,-21 Z";

const trees = [
  { x: 24, scale: 0.6, opacity: 0.6 },
  { x: 46, scale: 0.95, opacity: 1 },
  { x: 70, scale: 0.7, opacity: 0.75 },
  { x: 138, scale: 0.5, opacity: 0.55 },
  { x: 188, scale: 0.8, opacity: 0.85 },
  { x: 208, scale: 0.55, opacity: 0.6 },
  { x: 282, scale: 0.65, opacity: 0.7 },
  { x: 306, scale: 1, opacity: 1 },
  { x: 332, scale: 0.75, opacity: 0.8 },
  { x: 386, scale: 0.5, opacity: 0.55 },
];
</script>

<style scoped>
.treeline {
  position: absolute;
  bottom: 100%;
  left: 0;
  display: block;
  fill: color-mix(in srgb, var(--color-forest) 38%, var(--surface));
  pointer-events: none;
}

@media print {
  .treeline {
    display: none;
  }
}
</style>
