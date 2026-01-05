export function buildPrompt(userIntent: string) {
  return `
You are correcting an existing rough hand-drawn sketch.

Goal:
- Clean messy lines
- Straighten shapes
- Fix proportions
- Improve clarity

Rules:
- Preserve original structure
- Do not add or remove objects
- Do not change layout
- No artistic styling
- Minimal clean line-art only

User intent:
${userIntent}
`
}
