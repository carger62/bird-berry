<script setup lang="ts">
import WidgetContainer from '@/components/WidgetContainer.vue'
import Camera from '@primeicons/vue/camera'
import Microchip from '@primeicons/vue/microchip'
import Video from '@primeicons/vue/video'
</script>

<script setup lang="ts"></script>
<template>
  <WidgetContainer title="Stream" :icon="Video"></WidgetContainer>
  <WidgetContainer title="Camera" :icon="Camera"></WidgetContainer>
  <WidgetContainer title="Sensor 1" :icon="Microchip"></WidgetContainer>
  <WidgetContainer title="Sensor 2" :icon="Microchip"></WidgetContainer>
</template>
<style scoped></style>
