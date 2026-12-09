<script setup lang="ts"></script>
<template>
  <div class="layout"><slot></slot></div>
</template>
<style scoped>
.layout {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1rem;
}
</style>
