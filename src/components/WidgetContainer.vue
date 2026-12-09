<script setup lang="ts">
defineProps({
  title: String,
  icon: Object,
})
</script>
<template>
  <div class="container">
    <template v-if="title">
      <div class="title">
        <component v-if="icon" :is="icon" color="#ce0140"></component>
        <h4>{{ title }}</h4>
      </div>
      <div class="separator"></div
    ></template>

    <slot></slot>
  </div>
</template>
<style scoped>
.container {
  border-radius: 0.5rem;
  background-color: #fff;
  box-shadow: 0 0 5px 1px #e6e6e6;
  padding: 1rem;
}
.title {
  display: flex;
  gap: 0.5rem;
}
h4 {
  color: #ce0140;
  margin: 0;
  font-weight: 500;
}
.separator {
  margin-top: 0.5rem;
  border: 1px solid #e6e6e6;
}
</style>
