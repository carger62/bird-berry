<script lang="ts"></script>
<template>
  <header>
    <nav>
      <ul>
        <img src="/logo.png" alt="Logo" class="logo" />
        <li><RouterLink to="/">Stream</RouterLink></li>
        <li><RouterLink to="/gallery">Gallery</RouterLink></li>
        <li><RouterLink to="/system">System</RouterLink></li>
      </ul>
    </nav>
  </header>
</template>
<style scoped>
ul {
  list-style-type: none;
  margin: 0;
  padding: 0;
  background-color: #fff;
  display: flex;
  align-items: center;
}

ul li a {
  display: block;
  color: #ce0140;
  padding: 14px 16px;
  text-decoration: none;
}

ul li a:hover {
  font-weight: 500;
}

.logo {
  height: 50px;
  width: auto;
  object-fit: contain;
  padding-top: 5px;
  padding-bottom: 5px;
}
</style>
