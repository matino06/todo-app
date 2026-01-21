<script setup>
import { RouterView } from 'vue-router'
</script>

<template>
  <nav>
    <RouterLink to="/">Home</RouterLink> |
    <RouterLink to="/about">About</RouterLink>
  </nav>

  <RouterView />
</template>

<style>
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: 'Segoe UI', Roboto, Arial, sans-serif;
  background: #f0f2f5;
  color: #333;
}

nav {
  background: white;
  padding: 12px 20px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
}

nav a {
  color: #42b983;
  margin-right: 15px;
  text-decoration: none;
  font-weight: 600;
}

nav a.router-link-active {
  border-bottom: 2px solid #42b983;
}
</style>
