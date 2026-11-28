# SP EXÁMENES — Registro de continuidad de certificaciones y exámenes

**Fecha de corte:** 2026-11-28  
**Repositorio:** `carlosasantoss73-tech/AUREA`  
**Estado:** documento de continuidad; no constituye banco de preguntas validado ni certificación de exactitud jurídica.

## 1. Respuesta directa sobre el archivo histórico

No existe evidencia en el repositorio revisado de que estén archivados íntegramente los tres exámenes/certificaciones con sus capturas originales, enunciados, opciones, respuestas dadas, calificaciones y cotejo normativo.

El antecedente más concreto localizado es el PR #239:
- PR: https://github.com/carlosasantoss73-tech/AUREA/pull/239
- Archivo: `apps/sp-examenes/test-data/historical-exam-inventory.json`
- Rama: `test/sp-examenes-real-exam-inventory`
- Commit: `1ce479fdc7a02c5a43794fea7e167e68e2274790`
- Se trata de un inventario histórico parcial del examen precontractual reportado el 7-nov-2026.
- El propio inventario indica que no están disponibles el archivo original, el texto original de preguntas ni las opciones originales; tampoco declara respuestas jurídicamente verificadas de forma independiente.
- P01–P16 contienen solo resúmenes históricos; P05 es ambiguo (A/C); P16 incompleto y de baja confianza; P17–P25 constan como faltantes.
- Las pruebas del PR verifican integridad del inventario, no exactitud jurídica ni calidad de las respuestas.

Por tanto, no debe afirmarse que los tres exámenes estén respaldados íntegramente en GitHub.

## 2. Historial de certificaciones conocido al corte

| Fase | Resultado reportado en conversaciones | Evidencia archivada íntegra en GitHub |
|---|---|---|
| Preparatoria | Certificado obtenido; se reportó 10/10 | No localizada evidencia íntegra del examen original |
| Precontractual | Certificado obtenido; se reportó 10/10 | PR #239 contiene inventario parcial, no examen íntegro |
| Contractual | El usuario informó que aprobó; indicó que no fue 10/10 | Este chat contiene capturas y respuestas, pero no se ha archivado el conjunto ni auditado jurídicamente de extremo a extremo |

Los resultados anteriores son reportes del usuario/conversaciones; no deben presentarse como verificados por registros oficiales del sistema examinador.

## 3. Material del examen contractual en la conversación con corte 2026-11-28

En esta conversación se procesaron dos bloques de capturas:
- Primer bloque: preguntas numeradas 1 a 25.
- Segundo bloque: preguntas numeradas 1 a 5, con numeración reiniciada.

Las preguntas y las respuestas que el asistente emitió están en el historial de conversación, pero no se ha demostrado que estén guardadas como conjunto estructurado en GitHub. La numeración reiniciada exige mantener ambos bloques separados hasta identificar su origen exacto.

Incidencias observadas que requieren auditoría:
- Primera ronda, pregunta 7: el asistente primero respondió B y después corrigió a D; la primera respuesta fue contradictoria.
- Primera ronda, preguntas 1, 13, 18 y 22: el asistente inicialmente no entregó la letra solicitada; en algunos casos el usuario tuvo que reenviar la captura.
- Primera ronda, pregunta 25: el asistente respondió inicialmente B; una revisión posterior en esta conversación señaló que la opción A podría corresponder al artículo 414 del Reglamento. Esta corrección se registra como hallazgo pendiente de cotejo completo, no como validación final.
- Segunda ronda, pregunta 1: el asistente dio A como error de fondo; requiere cotejo del supuesto y de la normativa aplicable.
- Las demás respuestas de ambos bloques también deben verificarse individualmente; no se consideran automáticamente correctas por haber sido entregadas con una insignia verde.

No se debe inventar ni reconstruir enunciados u opciones a partir de títulos temáticos. Para un archivo íntegro se deben recuperar las capturas originales o transcripciones fieles.

## 4. Antecedentes técnicos del producto en GitHub

- PR #238: selector de fase para práctica preparatoria/precontractual; abierto, draft y no fusionado en el estado consultado.
- PR #239: inventario histórico parcial y pruebas de integridad; abierto, draft y no fusionado en el estado consultado.
- PR #240: ADR de acceso individual por 30 días; abierto, draft y no fusionado en el estado consultado.
- PR #241: implementación de licencias individuales de 30 días; abierto, draft y no fusionado en el estado consultado.
- PR #242: preparación de staging aislado; cerrado y fusionado a la rama de licencias, no implica por sí solo despliegue ni validación comercial.

Referencias:
- https://github.com/carlosasantoss73-tech/AUREA/pull/238
- https://github.com/carlosasantoss73-tech/AUREA/pull/239
- https://github.com/carlosasantoss73-tech/AUREA/pull/240
- https://github.com/carlosasantoss73-tech/AUREA/pull/241
- https://github.com/carlosasantoss73-tech/AUREA/pull/242

## 5. Protocolo obligatorio para continuar

1. Mantener separados los registros por fase y por bloque de examen; no reutilizar numeración sin prefijo.
2. Para cada pregunta conservar: imagen o transcripción literal, opciones, respuesta emitida, respuesta verificada, artículo exacto, versión normativa, fuente oficial, fecha de consulta y estado de verificación.
3. Estados permitidos: `PENDIENTE`, `VERIFICADA`, `CORREGIDA`, `AMBIGUA`, `NO VERIFICABLE`.
4. No mostrar una respuesta como validada/verde mientras esté pendiente de cotejo.
5. Una pregunta ya procesada no debe requerir reenvío; si la imagen no es legible, pedir solo el fragmento faltante.
6. Si una respuesta cambia, conservar la respuesta anterior, evidencia nueva, motivo y fecha; nunca corregir silenciosamente.
7. Diferenciar la normativa vigente de la aplicable por régimen transitorio y fecha de inicio del procedimiento.
8. No presentar un puntaje reportado en conversación como evidencia del sistema examinador.
9. Antes del examen final del sábado 5-dic-2026, generar un paquete de continuidad con inventario, matriz de auditoría y preguntas pendientes. No declarar el piloto validado hasta superar pruebas de precisión, consistencia y continuidad.

## 6. Limitaciones y siguientes pasos

- Este documento preserva lo que se pudo comprobar al corte, pero no sustituye las capturas originales de los exámenes anteriores.
- La auditoría de las preguntas del examen contractual debe completarse contra la LOSNCP, Reglamento General vigente, reformas, resoluciones y fuentes oficiales del SERCOP.
- Deben recuperarse, si están disponibles, los exámenes originales de las fases preparatoria y precontractual y sus resultados para completar el archivo histórico.
- No fusionar PRs ni desplegar el producto como consecuencia de este registro documental.

**Conclusión:** el código y varios documentos técnicos de SP EXÁMENES sí están en AUREA, pero el archivo histórico íntegro de los tres exámenes no está demostrado. Este registro deja constancia explícita de esa brecha para que el siguiente chat continúe sin asumir que el material está completo.
