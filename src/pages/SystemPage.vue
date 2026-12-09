<script setup lang="ts">
import TileLayout from '@/components/TileLayout.vue'
import WidgetContainer from '@/components/WidgetContainer.vue'
import { Box, Calculator, Desktop, PowerOff, Save, Wifi } from '@primeicons/vue'
</script>
<template>
  <TileLayout>
    <WidgetContainer title="CPU" :icon="Calculator" /><WidgetContainer
      title="Memory"
      :icon="Save"
    /><WidgetContainer title="Storage" :icon="Box" /><WidgetContainer
      title="GPU"
      :icon="Desktop"
    /><WidgetContainer title="Network" :icon="Wifi" /><WidgetContainer
      title="Power"
      :icon="PowerOff"
    />
  </TileLayout>
</template>
<style scoped></style>
