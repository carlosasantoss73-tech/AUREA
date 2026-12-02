import { describe, expect, it } from "vitest";
import { enforceSingleAnswerContract } from "./response-contract.js";

const URL = "https://portal.compraspublicas.gob.ec/sercop/ley.pdf";
const VERIFIED = ["SERCOP — LOSNCP — " + URL];

function answer(firstLine: string, sourceUrl = URL): string {
  return [
    firstLine,
    "Fundamento verificable: el supuesto se contrasta con la norma recuperada.",
    "Fuentes oficiales:",
    "SERCOP — LOSNCP — " + sourceUrl,
    "Qué no se pudo verificar: no hay datos adicionales pendientes.",
    "Confianza: media"
  ].join("\n");
}

describe("enforceSingleAnswerContract", () => {
  it("accepts exactly one multiple-choice answer with a retrieved source", () => {
    const result = enforceSingleAnswerContract(answer("Respuesta: B — Opción B"), [URL], VERIFIED);
    expect(result).toContain("Respuesta: B — Opción B");
    expect(result).not.toContain("NO CONCLUYENTE");
  });

  it("accepts one direct answer for an open case", () => {
    const result = enforceSingleAnswerContract(answer("Respuesta directa: procede bajo el supuesto indicado."), [URL], VERIFIED);
    expect(result).toContain("Respuesta directa:");
    expect(result).not.toContain("NO CONCLUYENTE");
  });

  it("fails closed when the model emits two answer headers", () => {
    const result = enforceSingleAnswerContract(
      answer("Respuesta: A — Opción A") + "\nRespuesta: B — Opción B",
      [URL],
      VERIFIED
    );
    expect(result).toMatch(/^NO CONCLUYENTE/);
    expect(result).toContain("más de un encabezado");
  });

  it("fails closed when the explanation contradicts the selected letter", () => {
    const result = enforceSingleAnswerContract(
      answer("Respuesta: A — Opción A").replace(
        "Qué no se pudo verificar:",
        "La respuesta correcta es B.\nQué no se pudo verificar:"
      ),
      [URL],
      VERIFIED
    );
    expect(result).toMatch(/^NO CONCLUYENTE/);
    expect(result).toContain("letra distinta");
  });

  it("rejects a URL that was not retrieved in this request", () => {
    const result = enforceSingleAnswerContract(
      answer("Respuesta: C — Opción C", "https://example.test/fake.pdf"),
      [URL],
      VERIFIED
    );
    expect(result).toMatch(/^NO CONCLUYENTE/);
    expect(result).toContain("no coincide");
  });

  it("rejects a multiple-choice response without a single letter", () => {
    const result = enforceSingleAnswerContract(answer("Respuesta: A o B — depende"), [URL], VERIFIED);
    expect(result).toMatch(/^NO CONCLUYENTE/);
  });

  it("normalizes a model abstention to a traceable low-confidence response", () => {
    const result = enforceSingleAnswerContract(
      "NO CONCLUYENTE — falta recuperar el artículo exacto.",
      [],
      []
    );
    expect(result).toMatch(/^NO CONCLUYENTE/);
    expect(result).toContain("No se recuperó ninguna fuente oficial");
    expect(result).toContain("Confianza: baja");
  });

  it("rejects a response missing required traceability sections", () => {
    const result = enforceSingleAnswerContract(
      "Respuesta: D — Opción D\nFundamento verificable: coincide.",
      [URL],
      VERIFIED
    );
    expect(result).toMatch(/^NO CONCLUYENTE/);
    expect(result).toContain("faltan secciones");
  });

  it("rejects an unverified extra URL even when a verified URL is also present", () => {
    const result = enforceSingleAnswerContract(
      answer("Respuesta: A — Opción A").replace(
        "Fuentes oficiales:\n",
        "Fuentes oficiales:\nhttps://example.test/fake.pdf\n"
      ),
      [URL],
      VERIFIED
    );
    expect(result).toMatch(/^NO CONCLUYENTE/);
    expect(result).toContain("una o más URL");
  });

  it("rejects an unverified URL anywhere in the answer, not only in the sources section", () => {
    const result = enforceSingleAnswerContract(
      answer("Respuesta: B — Opción B").replace(
        "Fundamento verificable:",
        "Fundamento verificable: consultar también https://example.test/unverified.pdf."
      ),
      [URL],
      VERIFIED
    );
    expect(result).toMatch(/^NO CONCLUYENTE/);
    expect(result).toContain("una o más URL");
  });
});
