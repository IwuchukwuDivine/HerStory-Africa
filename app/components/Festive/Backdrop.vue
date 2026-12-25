<template>
  <ClientOnly>
    <FestiveSnow v-if="snowing" />
  </ClientOnly>
</template>

<script setup lang="ts">
/**
 * Mounted once in app.vue (and error.vue), so the winter sky sits behind every
 * public page whatever its layout. The admin console stays a plain workspace.
 */
const { festive, checkSeason } = useFestive();
const { festiveSnow } = useApp();
const route = useRoute();

const snowing = computed(
  () =>
    festive.value && festiveSnow.value && !route.path.startsWith("/admin"),
);

// `snowing` on <html> lets the few sections that paint their own background
// go translucent (see main.css), so the sky shows through them too.
useHead({ htmlAttrs: { class: computed(() => (snowing.value ? "snowing" : "")) } });

onMounted(checkSeason);
</script>
