<script setup lang="ts">
import WidgetContainer from '@/components/WidgetContainer.vue'
import Camera from '@primeicons/vue/camera'
import Microchip from '@primeicons/vue/microchip'
import Video from '@primeicons/vue/video'
</script>

<script setup lang="ts"></script>
<template>
  <main class="layout">
    <section class="main-content">
      <WidgetContainer title="Stream" :icon="Video"></WidgetContainer>
    </section>

    <aside class="sidebar">
      <WidgetContainer title="Camera" :icon="Camera"></WidgetContainer>
      <WidgetContainer title="Sensor 1" :icon="Microchip"></WidgetContainer>
      <WidgetContainer title="Sensor 2" :icon="Microchip"></WidgetContainer>
    </aside>
  </main>
</template>
<style scoped>
.layout {
  display: grid;
  grid-template-columns: 3fr 1fr;
  gap: 1rem;
  min-height: 500px;
}

.main-content {
  display: grid;
}

.sidebar {
  display: grid;
  grid-template-rows: repeat(3, 1fr);
  gap: 1rem;
}

/* Mobile */
@media (max-width: 768px) {
  .layout {
    grid-template-columns: 1fr;
  }

  .main-content {
    min-height: 300px;
  }

  .sidebar {
    grid-template-rows: 1fr;
  }
}
</style>
