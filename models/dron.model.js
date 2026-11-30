// Modelo Dron: reglas de validación de un reporte de ubicación (aclaración 4: la validación es negocio).

const ID_DRON = /^[A-Za-z0-9]{6}$/;

const esNumero = (valor) => typeof valor === "number" && Number.isFinite(valor);
const enRango = (valor, min, max) => esNumero(valor) && valor >= min && valor <= max;

// id de 6 caracteres alfanuméricos, latitud y longitud numéricas (en rango GPS) y altura numérica >= 0.
export const esReporteValido = (reporte) => {
  if (reporte === null || typeof reporte !== "object" || Array.isArray(reporte)) return false;
  const { id, latitud, longitud, altura } = reporte;

  return (
    typeof id === "string" &&
    ID_DRON.test(id) &&
    enRango(latitud, -90, 90) &&
    enRango(longitud, -180, 180) &&
    esNumero(altura) &&
    altura >= 0
  );
};

// Arma el registro a persistir: solo los campos de la entidad (descarta cualquier otro del body).
export const crearDron = ({ id, latitud, longitud, altura }, fechaActualizacion) => ({
  id,
  latitud,
  longitud,
  altura,
  fechaActualizacion,
});

export default { esReporteValido, crearDron };
