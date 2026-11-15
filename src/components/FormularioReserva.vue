<template>
  <form @submit.prevent="enviar" class="formulario">
    <h3>Nueva Reserva de Batería</h3>
    <input v-model="form.nombre_estudiante" placeholder="Nombre del estudiante" required />
    <select v-model="form.nivel" required>
      <option value="" disabled>Seleccione nivel</option>
      <option value="Básico">Básico</option>
      <option value="Intermedio">Intermedio</option>
      <option value="Avanzado">Avanzado</option>
    </select>
    <input v-model="form.horario" placeholder="Ej: Lunes 16:00" required />
    
    <button type="submit" :disabled="cargando">
      {{ cargando ? 'Guardando...' : 'Reservar Clase' }}
    </button>
    <p v-if="error" class="error">{{ error }}</p>
  </form>
</template>

<script setup>
import { ref } from 'vue';
import { apiService } from '../services/api';

const emit = defineEmits(['reservaCreada']);
const form = ref({ nombre_estudiante: '', nivel: '', horario: '' });
const cargando = ref(false);
const error = ref(null);

const enviar = async () => {
  cargando.value = true;
  error.value = null;
  try {
    await apiService.crearReserva(form.value);
    form.value = { nombre_estudiante: '', nivel: '', horario: '' }; // Limpiar
    emit('reservaCreada'); // Avisamos al componente padre
  } catch (err) {
    error.value = 'Ocurrió un error al guardar. Intente de nuevo.';
  } finally {
    cargando.value = false;
  }
};
</script>

<style scoped>
.formulario { display: flex; flex-direction: column; gap: 10px; max-width: 300px; margin-bottom: 20px;}
.error { color: red; }
</style>
