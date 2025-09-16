import { defineStore } from 'pinia'
import { listar, registrar, eliminar } from '@/services/EstadoService'

export const useEstadoStore = defineStore('estado', {
  state: () => ({
    estados: []
  }),
  actions: {
    async cargar() {
      const res = await listar()
      this.estados = res.data
    },
    async registrarEstado(nuevo) {
      const res = await registrar(nuevo)
      this.estados.push(res.data)
    },
    async eliminarEstado(id) {
      await eliminar(id)
      this.estados = this.estados.filter(e => e.id !== id)
    }
  }
})
