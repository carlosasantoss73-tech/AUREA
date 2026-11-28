# SP EXÁMENES — Auditoría documental preliminar del bloque contractual

**Fecha de corte:** 2026-11-28  
**Repositorio:** `carlosasantoss73-tech/AUREA`  
**Estado:** auditoría preliminar; NO constituye validación final de las 30 respuestas.

## 1. Resultado de recuperación

- El documento de continuidad del 28-nov-2026 ya consta en `main` (SHA de archivo consultado: `d1ff7bd2c4cdb29050b50a21f86a7bb52fca9fa0`). PR #253 ya no aparece entre los PR abiertos; la copia de continuidad está accesible desde `main`.
- El README vigente de SP EXÁMENES en `main` define el producto como práctica/estudio, con consulta a fuentes oficiales y salida NO CONCLUYENTE cuando no hay evidencia suficiente.
- PR #252 continúa abierto/en borrador según la búsqueda de PR abiertos. Su descripción indica que la integración de licencias de 30 días aún requiere CI, revisión del diff y smoke test real en staging. No se declara desplegado ni comercialmente validado.
- La auditoría del examen contractual recuperó etiquetas de respuesta del historial, pero no las capturas originales ni los enunciados/opciones literales. Por ello ninguna respuesta se eleva a VERIFICADA solo por haber sido contestada previamente.

## 2. Respuestas históricas recuperadas — Bloque 1 (P01–P25)

Las letras y resúmenes siguientes son únicamente registros históricos de la conversación. Sin imagen/transcripción literal y opciones no se puede confirmar que correspondan a la pregunta exacta ni cerrar la verificación.

| ID | Respuesta histórica / resumen | Referencia citada en la conversación | Estado |
|---|---|---|---|
| B1-P01 | A — Agencias de viaje | — | PENDIENTE |
| B1-P02 | B — Certificado de cumplimiento UAFE | Reglamento, art. 60 | PENDIENTE |
| B1-P03 | D — Ministerio de Economía y Finanzas | — | PENDIENTE |
| B1-P04 | A — Intermediación de proveedores | Reglamento, art. 354 | PENDIENTE |
| B1-P05 | C — Ejecución de obras | — | PENDIENTE |
| B1-P06 | A — Avance físico y liquidación financiera/contable | Reglamento, art. 410 | PENDIENTE |
| B1-P07 | B inicialmente; corregida a D — Contratista incumplido | Reglamento vigente, art. 409 | CORRECCIÓN HISTÓRICA; falta enunciado/opciones |
| B1-P08 | A — 3 meses | — | PENDIENTE |
| B1-P09 | C — 100% del anticipo | Reglamento, art. 332.1 | PENDIENTE |
| B1-P10 | A — Incumplimiento de obligaciones contractuales | — | PENDIENTE |
| B1-P11 | A — Entidad contratante | Reglamento, art. 356 | PENDIENTE |
| B1-P12 | D — Garantías por valor otorgado | — | PENDIENTE |
| B1-P13 | D — 15% del contrato principal | LOSNCP, art. 101 | PENDIENTE — requiere precisar objeto y supuesto |
| B1-P14 | C — Ejecución de garantías | Reglamento, art. 71 | PENDIENTE |
| B1-P15 | D — 5 días | Reglamento, referencia histórica incompleta | PENDIENTE |
| B1-P16 | D | — | PENDIENTE |
| B1-P17 | B | — | PENDIENTE |
| B1-P18 | B | — | PENDIENTE |
| B1-P19 | C | — | PENDIENTE |
| B1-P20 | B | — | PENDIENTE |
| B1-P21 | D | — | PENDIENTE |
| B1-P22 | C | — | PENDIENTE |
| B1-P23 | D | — | PENDIENTE |
| B1-P24 | A | — | PENDIENTE |
| B1-P25 | B inicialmente; corregida a A — formalización/liquidación correspondiente | LOSNCP, art. 95; Reglamento, art. 414 | CORRECCIÓN CON SOPORTE NORMATIVO; falta enunciado/opciones |

## 3. Segundo bloque — cinco preguntas/casos

El historial conserva que se recibió un segundo bloque con numeración reiniciada (P01–P05). Solo se recuperó una respuesta histórica: B2-P01 = A, identificada previamente como respuesta de fondo errónea y pendiente de reexaminar. Los enunciados, opciones y las otras cuatro respuestas no se recuperaron en la evidencia disponible. No reconstruir.

| ID | Evidencia recuperada | Estado |
|---|---|---|
| B2-P01 | Respuesta histórica A; registrada como probablemente errónea, sin pregunta literal | PENDIENTE / REVISIÓN PRIORITARIA |
| B2-P02 | No recuperada | NO VERIFICABLE con la evidencia actual |
| B2-P03 | No recuperada | NO VERIFICABLE con la evidencia actual |
| B2-P04 | No recuperada | NO VERIFICABLE con la evidencia actual |
| B2-P05 | No recuperada | NO VERIFICABLE con la evidencia actual |

## 4. Cotejos normativos que sí se pudieron realizar

### 4.1 B1-P25 — liquidación y extinción de obligaciones

La LOSNCP vigente alojada por SERCOP diferencia:
- Art. 95: la liquidación pone fin al negocio jurídico; el pago efectivo de los valores liquidados extingue absolutamente las obligaciones derivadas del contrato, sin perjuicio de responsabilidades posteriores.
- El Reglamento General consolidado, reformado hasta el 30-jul-2026, art. 414, señala que la terminación no extingue por sí sola todas las obligaciones y que solo con la liquidación se pone fin al negocio jurídico.

Por tanto, si el enunciado pregunta cuándo se pone fin al negocio jurídico, la opción que indica la liquidación es la que concuerda con el texto legal. Si pregunta cuándo se extinguen absolutamente las obligaciones, debe distinguirse el pago efectivo. Se conserva la respuesta previa B→A como corrección sustentada en esa distinción, pero no se cierra la pregunta sin cotejar su enunciado y opciones originales.

Fuentes oficiales:
- LOSNCP, PDF SERCOP: https://portal.compraspublicas.gob.ec/sercop/wp-content/uploads/2025/12/LOSNCP.pdf
- Reglamento General consolidado (última reforma 30-jul-2026), PDF SERCOP: https://portal.compraspublicas.gob.ec/sercop/wp-content/uploads/2026/08/REGLAMENTO-DE-LA-LEY-ORGANICA-SISTEMA-NACIONAL-CONTRATACION-PUBLICA.pdf

### 4.2 B1-P13 — porcentaje del artículo 101 LOSNCP

No es correcto validar ni descartar automáticamente el 15% sin el enunciado. El art. 101 vigente distingue supuestos:
- Contratos complementarios ordinarios: hasta 8% del valor del contrato principal.
- Para obras, el agregado de contratos complementarios, órdenes de trabajo y diferencias en cantidades tiene límite general de 15%.
- Para consultoría, los contratos complementarios no podrán exceder 15%.
- Existen supuestos excepcionales sujetos a informe favorable de Contraloría y límite especial.

La respuesta histórica D (15%) queda PENDIENTE hasta identificar qué figura y objeto contractual preguntaba el ítem.

Fuente oficial: LOSNCP, PDF SERCOP, art. 101, páginas 56–57: https://portal.compraspublicas.gob.ec/sercop/wp-content/uploads/2025/12/LOSNCP.pdf

### 4.3 B1-P07 — contratista incumplido

El art. 409 del Reglamento consolidado establece que la resolución de terminación unilateral debe declarar al contratista como incumplido. Esto respalda la distinción histórica entre adjudicatario fallido y contratista incumplido, pero falta el enunciado y las opciones para confirmar que ese era el supuesto preguntado.

Fuente oficial: Reglamento General consolidado, art. 409: https://portal.compraspublicas.gob.ec/sercop/wp-content/uploads/2026/08/REGLAMENTO-DE-LA-LEY-ORGANICA-SISTEMA-NACIONAL-CONTRATACION-PUBLICA.pdf

## 5. Regla temporal obligatoria

El Reglamento consolidado consultado indica última reforma 30-jul-2026 por Decreto Ejecutivo 461, publicado en Registro Oficial Suplemento 337 de 30-jul-2026. El comunicado oficial del SERCOP señala que los procedimientos continúan bajo la normativa vigente al momento de su inicio, desde la fase preparatoria y precontractual, según el régimen transitorio. Para cada pregunta debe establecerse si consulta la regla general vigente o un procedimiento sujeto a transición.

- Comunicado SERCOP: https://portal.compraspublicas.gob.ec/sercop/comunicado-oficial-reformas-al-reglamento-de-contratacion-publica-mantienen-una-transicion-ordenada-para-garantizar-la-continuidad-de-los-procedimientos/
- Decreto Ejecutivo 461: https://portal.compraspublicas.gob.ec/sercop/normativa/n_r_decretos/https-portal-compraspublicas-gob-ec-sercop-wp-content-uploads-2026-07-decreto-ejecutivo-no-461-20260629212208-pdf

## 6. Decisión y siguiente acción

1. No declarar el bloque de 30 preguntas auditado ni el piloto aprobado todavía.
2. Mantener todas las preguntas sin texto original en PENDIENTE/NO VERIFICABLE.
3. Priorizar recuperación de las capturas originales de B1-P01–P25 y B2-P01–P05 desde el historial donde se compartieron; no pedir reenvío de lo que aún pueda recuperarse.
4. Cuando se disponga del texto literal, completar para cada ítem: enunciado, opciones, respuesta histórica, respuesta correcta, artículo/numeral, régimen temporal, fuente primaria, fecha de consulta y explicación breve.
5. Ejecutar una segunda pasada independiente sobre las 30 preguntas y registrar cambios sin borrar respuestas previas.
6. Mantener separados los resultados de auditoría jurídica del examen y las pruebas técnicas del Worker/licencias. No desplegar ni fusionar PR #252 como sustituto de la prueba funcional en staging.

**RESULTADO:** recuperadas las respuestas históricas disponibles y cotejadas tres incidencias normativas relevantes; se confirma soporte para la corrección conceptual de B1-P25, se identifica ambigüedad material en B1-P13 y se confirma la distinción normativa de B1-P07.  
**EVIDENCIA:** fuentes oficiales SERCOP citadas; documento de continuidad y README del repositorio; historial recuperado parcialmente.  
**DECISIÓN:** no certificar ninguna de las 30 respuestas sin el enunciado/opciones originales.  
**APRENDIZAJE:** una letra correcta no se puede verificar fuera del supuesto literal y de la versión normativa temporalmente aplicable.  
**ADAPTACIÓN:** conservar respuestas históricas como datos, no como verdad validada; separar correcciones y evidencias.  
**SIGUIENTE ACCIÓN:** completar la matriz con las capturas originales y cerrar los 30 cotejos antes de la prueba final del 5-dic-2026.
