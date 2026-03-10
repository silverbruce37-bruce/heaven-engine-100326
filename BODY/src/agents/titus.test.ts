import { describe, test, expect } from "bun:test"
import { TITUS_SYSTEM_PROMPT } from "./titus"

describe("TITUS_SYSTEM_PROMPT Berean invocation policy", () => {
  test("should direct providing ONLY the file path string when invoking Berean", () => {
    // #given
    const prompt = TITUS_SYSTEM_PROMPT

    // #when / #then
    // Should mention Berean and providing only the path
    expect(prompt.toLowerCase()).toMatch(/berean.*only.*path|path.*only.*berean/)
  })

  test("should forbid wrapping Berean invocation in explanations or markdown", () => {
    // #given
    const prompt = TITUS_SYSTEM_PROMPT

    // #when / #then
    // Should mention not wrapping or using markdown for the path
    expect(prompt.toLowerCase()).toMatch(/not.*wrap|no.*explanation|no.*markdown/)
  })
})
