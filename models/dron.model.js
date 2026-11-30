const ID_DRON = /^[A-Za-z0-9]{6}$/;

const esNumero = (valor) => typeof valor === "number" && Number.isFinite(valor);
const enRango = (valor, min, max) => esNumero(valor) && valor >= min && valor <= max;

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

export const crearDron = ({ id, latitud, longitud, altura }, fechaActualizacion) => ({
  id,
  latitud,
  longitud,
  altura,
  fechaActualizacion,
});

export default { esReporteValido, crearDron };
