<script setup lang="ts">
import { useEstadoStore } from '@/stores/EstadoStore'
import { ref, onMounted } from 'vue'

const estadoStore = useEstadoStore()
const nuevoEstado = ref("")

onMounted(() => {
  estadoStore.cargar()
})

const registrarEstado = async () => {
  if (!nuevoEstado.value) return
  await estadoStore.registrarEstado({ nombre: nuevoEstado.value })
  nuevoEstado.value = ""
}

const eliminarEstado = async (id: number) => {
  await estadoStore.eliminarEstado(id)
}
</script>

<template>
  <div>
    <h2>Gestión de Estados</h2>

    <input v-model="nuevoEstado" placeholder="Nuevo estado"/>
    <button @click="registrarEstado">Registrar</button>

    <hr />

    <ul>
      <li v-for="estado in estadoStore.estados" :key="estado.id">
        {{ estado.nombre }}
        <button @click="eliminarEstado(estado.id)">Eliminar</button>
      </li>
    </ul>
  </div>
</template>