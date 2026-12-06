import { describe, expect, it } from "vitest";
import { createInstitutionalSourceUnavailableResponse, SP_EXAMENES_INSTITUTIONAL_SOURCE_ONLY } from "./institutional-source-policy.js";

describe("SP EXÁMENES institutional source policy", () => {
  it("keeps the product in institutional-only mode", () => {
    expect(SP_EXAMENES_INSTITUTIONAL_SOURCE_ONLY).toBe(true);
  });

  it("fails closed when the approved institutional corpus is not connected", async () => {
    const response = createInstitutionalSourceUnavailableResponse();
    expect(response.status).toBe(503);
    const body = await response.json() as { code: string; answer: string; error: string };
    expect(body.code).toBe("INSTITUTIONAL_SOURCE_NOT_CONNECTED");
    expect(body.answer).toContain("NO CONCLUYENTE");
    expect(body.error).toContain("no consultará sitios web externos");
  });
});
