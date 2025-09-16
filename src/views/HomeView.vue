<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

const irAEstados = () => {
  router.push('/estados')
}
</script>

<template>
  <div>
    <h1>Bienvenido a la App de Estados</h1>
    <p>Selecciona el botón de estados para empezar: <button @click="irAEstados">Ir a Estados</button></p>
  </div>
</template>