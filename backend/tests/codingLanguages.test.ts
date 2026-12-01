import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Multi-Language Coding Submissions", () => {
  const app = createApp();

  it.each(["javascript", "python", "java", "c"])(
    "accepts submission in %s",
    async (language) => {
      const res = await request(app).post("/api/coding/submit").send({
        problemId: "prob-valid-parens",
        language,
        code: "// sample solution\nreturn true; print('ok'); printf('ok'); System.out.println();",
      });
      expect(res.status).toBe(201);
      expect(res.body.submission.language).toBe(language);
    }
  );
});
