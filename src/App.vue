<template>
  <main>
    <h1>Escuela de Percusión - Gestión</h1>
    <FormularioReserva @reservaCreada="cargarDatos" />
    <ListaReservas :reservas="lista" :cargando="cargando" :error="error" />
  </main>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import FormularioReserva from './components/FormularioReserva.vue';
import ListaReservas from './components/ListaReservas.vue';
import { apiService } from './services/api';

const lista = ref([]);
const cargando = ref(true);
const error = ref(null);

const cargarDatos = async () => {
  cargando.value = true;
  try {
    const datos = await apiService.obtenerReservas();
    if (datos) lista.value = datos;
  } catch (err) {
    error.value = 'Error de conexión con el servidor.';
  } finally {
    cargando.value = false;
  }
};

onMounted(() => {
  cargarDatos();
});
</script>

<style>
main { font-family: sans-serif; padding: 20px; }
</style>