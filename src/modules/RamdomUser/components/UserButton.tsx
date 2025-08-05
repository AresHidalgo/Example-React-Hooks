// Importamos React y el hook unificado para manejar usuarios
import React from 'react';
import { useUsuario } from '../hooks/useRamdomUser';

/**
 * Interfaz que define las propiedades del componente UserButton
 */
interface UserButtonProps {
  className?: string;        // Clases CSS adicionales para personalizar el estilo
  children?: React.ReactNode; // Contenido del botón (texto, iconos, etc.)
  variant?: 'blue' | 'green'; // Variante de color del botón
  // Props para modo controlado (cuando el estado se maneja desde el componente padre)
  onRefresh?: () => void;    // Función que se ejecuta al hacer clic
  cargando?: boolean;        // Estado de carga controlado externamente
}

/**
 * Componente de botón unificado para obtener usuarios aleatorios
 * 
 * Este componente puede funcionar en dos modos:
 * 1. Modo controlado: recibe onRefresh y cargando como props
 * 2. Modo no controlado: usa su propio hook interno
 * 
 * @param props - Propiedades del componente
 * @returns Componente de botón con funcionalidad de refresh
 */
export function UserButton({ 
  className = '', 
  children = 'Obtener Usuario',
  variant = 'blue',
  onRefresh,
  cargando: externalCargando
}: UserButtonProps) {
  // Siempre usamos el hook para mantener las reglas de React (hooks deben llamarse siempre)
  const { cargando: hookCargando, fetchUser } = useUsuario();
  
  // Lógica para determinar qué valores usar:
  // Si se proporcionan props externas, las usamos; sino usamos los del hook
  const finalCargando = externalCargando !== undefined ? externalCargando : hookCargando;
  const finalRefresh = onRefresh || fetchUser;

  /**
   * Manejador del evento click del botón
   * Ejecuta la función de refresh correspondiente
   */
  const handleClick = () => {
    if (finalRefresh) {
      finalRefresh();
    }
  };

  /**
   * Genera las clases CSS del botón basándose en la variante seleccionada
   * @returns {string} Clases CSS para el botón
   */
  const getButtonClasses = () => {
    // Clases base que se aplican a todas las variantes
    const baseClasses = 'px-4 py-2 disabled:bg-gray-400 text-white font-medium rounded-lg transition-colors duration-200';
    
    // Clases específicas según la variante de color
    const variantClasses = variant === 'blue' 
      ? 'bg-blue-500 hover:bg-blue-600' 
      : 'bg-green-500 hover:bg-green-600';
    
    // Combinamos todas las clases
    return `${baseClasses} ${variantClasses} ${className}`;
  };

  return (
    <button
      onClick={handleClick}
      disabled={finalCargando} // Deshabilitamos el botón mientras carga
      className={getButtonClasses()}
    >
      {/* Mostramos texto de carga o el contenido normal según el estado */}
      {finalCargando ? 'Cargando...' : children}
    </button>
  );
} 