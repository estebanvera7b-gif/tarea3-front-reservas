<template>
  <div>
    <h3>Clases Programadas</h3>
    <p v-if="cargando">Cargando reservas...</p>
    <p v-else-if="error" class="error">{{ error }}</p>
    <p v-else-if="reservas.length === 0">No hay reservas programadas aún.</p>
    
    <ul v-else>
      <!-- El :key="reserva.id" es la clave estable requerida -->
      <li v-for="reserva in reservas" :key="reserva.id">
        <strong>{{ reserva.nombre_estudiante }}</strong> - Nivel {{ reserva.nivel }} ({{ reserva.horario }})
      </li>
    </ul>
  </div>
</template>

<script setup>
defineProps({
  reservas: Array,
  cargando: Boolean,
  error: String
});
</script>

<style scoped>
.error { color: red; }
</style>
