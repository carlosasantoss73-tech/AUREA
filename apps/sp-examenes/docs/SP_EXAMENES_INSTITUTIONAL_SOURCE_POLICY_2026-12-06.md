# SP EXÁMENES — corrección de política de fuentes

**Fecha:** 2026-12-06  
**Rama:** `fix/sp-examenes-institutional-only-gate`  
**Base:** `main` en `a3c060ed758a94e3dfc43fab12d97e9e67cb6f60`  
**Estado:** contención fail-closed; no es todavía la integración del Bibliotecario.

## Decisión

SP EXÁMENES debe trabajar exclusivamente con el corpus institucional aprobado por el usuario. Las páginas web externas, búsquedas generales y conocimiento paramétrico del modelo no pueden sustituir ese corpus ni completar silenciosamente documentos ausentes.

## Hallazgo

El Worker de `main` consulta en vivo índices y páginas del SERCOP, descarga PDF desde URLs y selecciona documentos adicionales por expresiones regulares sobre el texto de la pregunta. No existe en el Worker de `main` una conexión demostrada al Bibliotecario/Knowledge OS ni un binding de recuperación institucional. La documentación del README confirma esta arquitectura web.

## Contención aplicada en esta rama

- Las solicitudes `POST /api/answer` se bloquean antes de cualquier recuperación o llamada al modelo.
- La respuesta es HTTP 503 con código `INSTITUTIONAL_SOURCE_NOT_CONNECTED` y texto `NO CONCLUYENTE`.
- No se consulta la web ni se genera una alternativa por probabilidad mientras falte la conexión institucional.
- Se incorpora una prueba unitaria de la política fail-closed.

Esta contención deshabilita temporalmente el servicio de respuestas. Es intencional: evita entregar respuestas que contradigan la directriz documental. No se despliega ni se fusiona en esta fase.

## Próximo trabajo requerido

1. Recuperar el contrato real del Bibliotecario/Knowledge OS y el índice institucional aprobado (no inventar un API ni una carpeta).
2. Confirmar qué documentos se encuentran aprobados, su versión, hash, estado y fecha de vigencia.
3. Implementar el adaptador de solo lectura sobre la interfaz ya existente, sin crear una segunda biblioteca.
4. Recuperar evidencia con identificador de documento, versión, página, fragmento y hash.
5. Entregar al modelo exclusivamente fragmentos del corpus autorizado.
6. Si el documento no se encuentra, está incompleto, no está aprobado o existe conflicto de versiones, devolver `NO CONCLUYENTE`.
7. Validar preguntas de benchmark con respuesta jurídica revisada independientemente antes de reactivar el endpoint.

## Inventario de capturas recuperadas

Se transcribieron 25 preguntas del bloque B1 y cinco del bloque B2 a `test-data/captured-exam-question-inventory-2026-12-06.json`. La fase de certificación no se infiere de la captura. Todas las claves de respuesta permanecen nulas y sin validar. Las capturas duplicadas se conservan como referencias de origen, no como preguntas adicionales.

## Criterios para retirar la contención

- El binding del Bibliotecario está identificado en código y configuración real.
- Se prueba lectura de solo lectura sobre el índice institucional aprobado.
- Cada fragmento devuelto tiene documento, versión, página y hash verificables.
- Se demuestra que no hay fallback web ni respuesta desde conocimiento general.
- La suite incluye corpus ausente, índice vacío, documento no aprobado, versión conflictiva, PDF no legible, pregunta ambigua y pregunta sin soporte.
- CI pasa y pruebas funcionales con preguntas reales superan el umbral de aceptación acordado.
- La activación requiere un cambio revisado y separado; esta rama no despliega ni modifica producción.

## Límite de esta entrega

La contención protege al cliente pero no hace que el producto vuelva a responder preguntas. La integración del recuperador institucional y la validación jurídica del banco son trabajo pendiente y no se deben declarar completados.
