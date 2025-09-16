<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <div>
    <header>
      <h1>Mi Frontend Vue</h1>
      <nav>
        <RouterLink to="/">Inicio</RouterLink> |
        <RouterLink to="/estados">Estados</RouterLink>
      </nav>
    </header>

    <main>
      <RouterView />
    </main>

    <footer>
      <small>© 2025 Gabriel Infante</small>
    </footer>
  </div>
</template>

