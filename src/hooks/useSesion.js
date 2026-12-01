import { useLocation } from 'react-router';

/**
 * Sesión simulada (no hay servidor): se guarda en sessionStorage, así que dura
 * mientras la pestaña esté abierta.
 */
const CLAVE = 'sesion';

/** Marca que el alumno ya inició sesión (lo llama la página de Login). */
export function iniciarSesion() {
  sessionStorage.setItem(CLAVE, 'activa');
}

/** Indica si el alumno ya inició sesión en esta pestaña. */
export function haySesion() {
  return sessionStorage.getItem(CLAVE) === 'activa';
}

/**
 * Devuelve una función que da la ruta real de un enlace del menú. Como en el prototipo
 * del Figma, "Información Académica" lleva al Login si todavía no hay sesión.
 * Usa useLocation para recalcularse en cada cambio de página (p. ej. justo después de entrar).
 * @returns {(enlace: { ruta: string }) => string}
 */
export function useRutaEnlace() {
  useLocation();
  const sesion = haySesion();
  return (enlace) => (enlace.ruta === '/info-academica' && !sesion ? '/login' : enlace.ruta);
}
