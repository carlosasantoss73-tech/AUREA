const REQUIRED_SECTIONS = [
  "Fundamento verificable",
  "Fuentes oficiales",
  "Qué no se pudo verificar",
  "Confianza"
] as const;

function headingPattern(heading: string): RegExp | null {
  switch (heading) {
    case "Fundamento verificable":
      return /^\s*(?:\*\*Fundamento verificable:\*\*|\*\*Fundamento verificable\*\*\s*:|Fundamento verificable\s*:)/i;
    case "Fuentes oficiales":
      return /^\s*(?:\*\*Fuentes oficiales:\*\*|\*\*Fuentes oficiales\*\*\s*:|Fuentes oficiales\s*:)/i;
    case "Qué no se pudo verificar":
      return /^\s*(?:\*\*Qué no se pudo verificar:\*\*|\*\*Qué no se pudo verificar\*\*\s*:|Qué no se pudo verificar\s*:)/i;
    case "Confianza":
      return /^\s*(?:\*\*Confianza:\*\*|\*\*Confianza\*\*\s*:|Confianza\s*:)/i;
    default:
      return null;
  }
}

function isHeading(line: string, heading: string): boolean {
  return headingPattern(heading)?.test(line) ?? false;
}

function sectionText(answer: string, heading: string): string {
  const lines = answer.split(/\r?\n/);
  const start = lines.findIndex(line => isHeading(line, heading));
  if (start < 0) return "";
  const pattern = headingPattern(heading);
  const firstLineContent = pattern ? lines[start].replace(pattern, "").trim() : "";
  const content: string[] = firstLineContent ? [firstLineContent] : [];
  for (const line of lines.slice(start + 1)) {
    if (REQUIRED_SECTIONS.some(next => isHeading(line, next))) break;
    content.push(line);
  }
  return content.join("\n").trim();
}

function stripBold(line: string): string {
  return line.trim().replace(/^\*\*(.*)\*\*$/, "$1").trim();
}

function noConclusion(reason: string, verifiedSourceLines: readonly string[]): string {
  const sources = verifiedSourceLines.length
    ? verifiedSourceLines.join("\n")
    : "No se recuperó ninguna fuente oficial verificable en esta consulta.";
  return [
    "NO CONCLUYENTE — " + reason,
    "Fundamento verificable:\nNo se selecciona una opción porque la salida no permite demostrar una respuesta única y trazable con la evidencia recuperada.",
    "Fuentes oficiales:\n" + sources,
    "Qué no se pudo verificar:\nLa unicidad de la respuesta, su coherencia interna y/o la correspondencia entre la fuente citada y el contenido efectivamente recuperado.",
    "Confianza: baja"
  ].join("\n\n");
}

/**
 * Enforces one answer header and source traceability after model generation.
 * It does not prove legal correctness or detect every multi-question image.
 */
export function enforceSingleAnswerContract(
  answer: string,
  verifiedSourceUrls: readonly string[],
  verifiedSourceLines: readonly string[]
): string {
  const normalized = answer.trim();
  if (!normalized) {
    return noConclusion("el motor no entregó una respuesta verificable.", verifiedSourceLines);
  }

  const lines = normalized.split(/\r?\n/);
  const firstLine = stripBold(lines[0] || "");
  const laterAnswerHeader = /^(?:\*\*)?(?:Respuesta(?: propuesta| directa)?|Respuesta final|Opción correcta)\s*:/i;
  if (lines.slice(1).some(line => laterAnswerHeader.test(stripBold(line)))) {
    return noConclusion("el motor emitió más de un encabezado de respuesta.", verifiedSourceLines);
  }

  const inconclusive = firstLine.match(/^NO CONCLUYENTE\s*[—–-]\s*(.+)$/i);
  if (inconclusive) {
    return noConclusion(inconclusive[1], verifiedSourceLines);
  }

  const multipleChoice = firstLine.match(/^Respuesta:\s*([A-D])\s*[—–-]\s*(.+)$/i);
  const direct = firstLine.match(/^Respuesta directa:\s*(.+)$/i);
  if (!multipleChoice && !direct) {
    return noConclusion("el motor no entregó una única respuesta en el formato exigido.", verifiedSourceLines);
  }

  for (const heading of REQUIRED_SECTIONS) {
    if (!lines.some(line => isHeading(line, heading))) {
      return noConclusion("faltan secciones obligatorias de fundamento, fuentes, verificación o confianza.", verifiedSourceLines);
    }
  }

  const sourceSection = sectionText(normalized, "Fuentes oficiales");
  const extractUrls = (value: string): string[] =>
    [...value.matchAll(/https?:\/\/[^\s<>"')\]]+/gi)]
      .map(match => match[0].replace(/[),.;]+$/g, "").split("#", 1)[0]);
  const normalizeUrl = (value: string): string =>
    value.trim().replace(/[),.;]+$/g, "").split("#", 1)[0];
  const citedUrls = extractUrls(normalized);
  const sourceUrls = extractUrls(sourceSection);
  const verifiedUrls = new Set(verifiedSourceUrls.filter(Boolean).map(normalizeUrl));
  const everyUrlVerified = citedUrls.length > 0 && citedUrls.every(url => verifiedUrls.has(url));
  const hasRetrievedSource = sourceUrls.length > 0 && sourceUrls.every(url => verifiedUrls.has(url));
  if (!hasRetrievedSource || !everyUrlVerified) {
    return noConclusion("una o más URL citadas no coinciden con fuentes recuperadas en esta solicitud.", verifiedSourceLines);
  }

  const confidenceSection = sectionText(normalized, "Confianza");
  if (!/\b(?:alta|media|baja)\b/i.test(confidenceSection)) {
    return noConclusion("no se indicó un nivel de confianza válido.", verifiedSourceLines);
  }

  if (multipleChoice) {
    const selected = multipleChoice[1].toUpperCase();
    const body = lines.slice(1).join("\n");
    const explicitLetters = [...body.matchAll(/(?:respuesta(?:\s+correcta|\s+final)|opción\s+correcta)\s*(?:es|:|—|-)\s*([A-D])\b/gi)]
      .map(match => match[1].toUpperCase());
    if (explicitLetters.some(letter => letter !== selected)) {
      return noConclusion("el fundamento contiene una letra distinta de la respuesta inicial.", verifiedSourceLines);
    }
  }

  return normalized;
}
