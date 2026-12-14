export function obtenerUrlDocumento(rutaArchivo) {
  const servidor = (process.env.REACT_APP_API_URL || '').replace(/\/+$/, '');
  return `${servidor}${rutaArchivo}`;
}
