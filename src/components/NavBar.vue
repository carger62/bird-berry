<script lang="ts"></script>
<template>
  <header>
    <nav class="nav">
      <img src="/logo.png" alt="Logo" class="logo" />
      <RouterLink to="/">Stream</RouterLink>
      <RouterLink to="/gallery">Gallery</RouterLink>
      <RouterLink to="/system">System</RouterLink>
    </nav>
  </header>
</template>
<style scoped>
.nav {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  border-bottom: 1px solid #e5e7eb;
}

a {
  color: #ce0140;
  text-decoration: none;
  transition: font-weight 0.2s ease;
}

a:hover {
  font-weight: 500;
}

.logo {
  height: 50px;
  padding: 0.5rem 0 0.5rem 0.5rem;
}
</style>
