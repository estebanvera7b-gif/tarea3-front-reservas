const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';
let abortController = null; 

export const apiService = {
  async obtenerReservas() {
    if (abortController) abortController.abort();
    abortController = new AbortController();

    try {
      const response = await fetch(`${BASE_URL}/reservas`, {
        signal: abortController.signal,
        credentials: 'include' 
      });
      if (!response.ok) throw new Error(`Error HTTP: ${response.status}`);
      const data = await response.json();
      return data.data; 
    } catch (error) {
      if (error.name === 'AbortError') return null; 
      throw error;
    }
  },

  async crearReserva(reserva) {
    await fetch(`${BASE_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ usuario: 'admin', password: '1234' })
    });

    const response = await fetch(`${BASE_URL}/reservas`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(reserva)
    });
    
    if (!response.ok) throw new Error('Error al crear la reserva');
    return await response.json();
  }
};
