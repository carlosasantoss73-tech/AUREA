export const SP_EXAMENES_INSTITUTIONAL_SOURCE_ONLY = true as const;

export function createInstitutionalSourceUnavailableResponse(): Response {
  return Response.json({
    code: "INSTITUTIONAL_SOURCE_NOT_CONNECTED",
    answer: "NO CONCLUYENTE — el repositorio documental institucional autorizado no está conectado a este entorno.",
    error: "Por seguridad, SP EXÁMENES no consultará sitios web externos ni utilizará conocimiento general para seleccionar una respuesta mientras no pueda recuperar evidencia del corpus institucional aprobado.",
    nextStep: "Conectar y validar el recuperador institucional de solo lectura; hasta entonces, el motor de respuestas permanece bloqueado."
  }, { status: 503 });
}
