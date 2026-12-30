// Único lugar para los datos de la empresa en /terms, /privacy y /refunds.
// Un valor vacío deja visible su marcador [POR COMPLETAR: …] y hace fallar
// `npm run build`.
export const datosEmpresa = {
  // Fecha desde la que rigen los tres documentos.
  fechaVigencia: "30 de diciembre de 2026",
  razonSocial: "Universal Business Software S.A.S.",
  nit: "901.884.206-1",
  domicilio: "Bogotá, Colombia",
  // También es el WhatsApp de contacto y de datos personales.
  telefonoAtencion: "+57 318 237 8772",
  // Persona o área encargada de los datos personales.
  areaDatosPersonales: "el equipo de Conjuno",
  // País o alcance del tratamiento, en la tabla de proveedores de /privacy.
  alcanceApple: "Generalmente en Estados Unidos",
  alcanceWompi: "Según su propia política",
};
