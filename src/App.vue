<script setup lang="ts">
import FooterBar from './components/FooterBar.vue'
import NavBar from './components/NavBar.vue'
</script>

<template>
  <NavBar />
  <main>
    <RouterView />
  </main>
  <FooterBar />
</template>

<style scoped></style>
