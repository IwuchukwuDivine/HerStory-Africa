<template>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    :viewBox="`0 0 ${full ? 300 : 60} 72`"
    fill="none"
    class="logo-svg"
    :style="{ height: size, width: 'auto' }"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="africa-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#b5451b" />
        <stop offset="100%" stop-color="#c8941a" />
      </linearGradient>
    </defs>

    <g transform="translate(4, 6)">
      <path
        d="M 28,2 C 34,2 40,4 42,9 C 44,13 46,17 44,22 C 46,26 47,30 45,35 C 47,40 46,46 42,51 C 38,57 32,62 28,62 C 24,62 18,57 14,51 C 10,46 9,40 11,35 C 9,30 10,26 12,22 C 10,17 12,13 14,9 C 16,4 22,2 28,2 Z"
        fill="url(#africa-grad)"
        opacity="0.15"
      />
      <path
        d="M 28,2 C 34,2 40,4 42,9 C 44,13 46,17 44,22 C 46,26 47,30 45,35 C 47,40 46,46 42,51 C 38,57 32,62 28,62 C 24,62 18,57 14,51 C 10,46 9,40 11,35 C 9,30 10,26 12,22 C 10,17 12,13 14,9 C 16,4 22,2 28,2 Z"
        stroke="url(#africa-grad)"
        stroke-width="2"
        fill="none"
      />
      <circle cx="28" cy="32" r="4" fill="url(#africa-grad)" />
      <circle
        cx="28"
        cy="32"
        r="7"
        fill="none"
        stroke="#c8941a"
        stroke-width="1.2"
        opacity="0.5"
      />
      <circle cx="22" cy="20" r="1.5" fill="#b5451b" opacity="0.6" />
      <circle cx="34" cy="24" r="1.5" fill="#c8941a" opacity="0.6" />
      <circle cx="20" cy="42" r="1.5" fill="#b5451b" opacity="0.6" />
      <circle cx="36" cy="44" r="1.5" fill="#c8941a" opacity="0.6" />
    </g>

    <!-- Holiday hat, tipped over the crown of the mark. It rises above the
         viewBox, which is why the svg lets its overflow show. -->
    <g v-if="festive" class="logo-svg__hat" transform="translate(32 13) rotate(-10)">
      <path
        d="M-14,-1 C-12,-13 -4,-21 6,-20 C14,-19 20,-13 22,-5 C17,-9 14,-10 11,-9 C13,-6 14,-4 14,-1 Z"
        fill="#c42020"
      />
      <path
        d="M11,-9 C7,-12 3,-12 0,-10"
        fill="none"
        stroke="#7e1212"
        stroke-width="1.2"
        stroke-linecap="round"
        opacity="0.6"
      />
      <rect
        x="-17"
        y="-3"
        width="34"
        height="7.5"
        rx="3.75"
        fill="#fffaf3"
        stroke="#e0cfc0"
        stroke-width="1"
      />
      <circle cx="22.5" cy="-3" r="4.2" fill="#fffaf3" stroke="#e0cfc0" stroke-width="1" />
    </g>

    <template v-if="full">
      <line
        x1="62"
        y1="12"
        x2="62"
        y2="60"
        stroke="currentColor"
        stroke-width="1"
        opacity="0.25"
      />
      <text
        x="72"
        y="42"
        font-family="'Playfair Display', Georgia, serif"
        font-size="32"
        font-weight="700"
      >
        <tspan fill="#b5451b">Her</tspan>
        <tspan fill="currentColor">Story</tspan>
      </text>
      <text
        x="73"
        y="58"
        font-family="'Inter', system-ui, sans-serif"
        font-size="10.5"
        font-weight="600"
        fill="#c8941a"
        letter-spacing="5"
      >
        AFRICA
      </text>
    </template>
  </svg>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    full?: boolean;
    size?: string;
    /** Wear the holiday hat. */
    festive?: boolean;
  }>(),
  {
    full: true,
    size: "2.25rem",
    festive: false,
  },
);
</script>

<style scoped>
.logo-svg {
  display: block;
  color: var(--text-primary);
  overflow: visible;
}

.logo-svg__hat {
  animation: logo-hat-on 0.4s ease-out;
}

@keyframes logo-hat-on {
  from {
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .logo-svg__hat {
    animation: none;
  }
}
</style>
