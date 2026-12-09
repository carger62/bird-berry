<script setup lang="ts">
const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="footer-content">
      <nav class="footer-links">
        <RouterLink to="/about">About</RouterLink>
        <RouterLink to="/privacy">Privacy</RouterLink>
        <RouterLink to="/imprint">Imprint</RouterLink>
      </nav>
      <span
        >&copy; {{ currentYear }} <span class="berry">BirdBerry</span>. All rights reserved.</span
      >
    </div>
  </footer>
</template>

<style scoped>
.footer {
  padding: 1.5rem;
  border-top: 1px solid #e5e7eb;
  background-color: #fff;
  color: #6b7280;
  font-size: 0.875rem;
}

.footer-content {
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.footer-links {
  display: flex;
  gap: 1.5rem;
  margin-bottom: 0.5rem;
}

.footer-links a {
  color: inherit;
  text-decoration: none;
  transition: color 0.2s ease;
}

.footer-links a:hover {
  color: #111827;
}
.berry {
  color: #ce0140;
}

@media (max-width: 600px) {
  .footer-content {
    flex-direction: column;
    text-align: center;
  }
}
</style>
