<script setup lang="ts">
import TileLayout from '@/components/TileLayout.vue'
import WidgetContainer from '@/components/WidgetContainer.vue'
</script>
<template>
  <TileLayout>
    <WidgetContainer title="CPU" /><WidgetContainer title="Memory" /><WidgetContainer
      title="Storage"
    /><WidgetContainer title="GPU" /><WidgetContainer title="Network" /><WidgetContainer
      title="Power"
    />
  </TileLayout>
</template>
<style scoped></style>
