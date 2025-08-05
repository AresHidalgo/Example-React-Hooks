
import { useState, useEffect } from 'react';

/**
 * Interfaz que define la estructura de datos de un usuario
 * Basada en la respuesta de la API de RandomUser.me
 */
interface Usuario {
  name: {
    first: string;  // Nombre del usuario
    last: string;   // Apellido del usuario
  };
  email: string;    // Email del usuario
  location: {
    country: string; // País de origen
  };
  picture: {
    large: string;   // URL de la imagen de perfil de alta resolución
  };
}

/**
 * Hook unificado para manejar usuarios aleatorios
 * 
 * Funcionalidades:
 * - Carga automática del primer usuario al montar el componente
 * - Función para refrescar y obtener un nuevo usuario
 * - Estado de carga para mostrar loading
 * 
 * @returns {Object} Objeto con:
 *   - usuario: datos del usuario actual o null si no hay usuario
 *   - cargando: estado booleano que indica si se está cargando
 *   - fetchUser: función para obtener un nuevo usuario
 */
export function useUsuario() {
  // Estado del usuario actual
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  // Estado de carga
  const [cargando, setCargando] = useState(true);

  /**
   * Función que obtiene un usuario aleatorio de la API
   * @returns {Promise<Usuario | null>} Usuario obtenido o null si hay error
   */
  const fetchUser = async () => {
    setCargando(true);
    
    try {
      // Hacemos la petición a la API
      const response = await fetch('https://randomuser.me/api/');
      const data = await response.json();
      const newUser = data.results[0];
      
      // Actualizamos el estado con el nuevo usuario
      setUsuario(newUser);
      
      return newUser;
    } catch (error) {
      console.error('Error al obtener usuario:', error);
      return null;
    } finally {
      setCargando(false);
    }
  };

  // Cargamos el primer usuario automáticamente al montar el componente
  useEffect(() => {
    fetchUser();
  }, []); // No necesitamos dependencias porque fetchUser no cambia

  return { 
    usuario, 
    cargando, 
    fetchUser
  };
}
