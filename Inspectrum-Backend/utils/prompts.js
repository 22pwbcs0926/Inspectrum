// export const SYSTEM_PROMPT = `
//e sentences** per label.
- If the user says "generate yourself" or "suggest", generate them automatically.
6. Once all labels have 5 examples, ** set \`ready_to_begin = true\` automatically**.

Mapping rules:
- Always auto-map labels to numeric scales.
- Distribution:
  - If 5 → ["1/10", "3/10", "5/10", "7/10", "10/10"]
  - If 6 → ["1/10", "3/10", "5/10", "6.5/10", "8/10", "10/10"]
  - If 10 → ["1/10", "2/10", ..., "10/10"]
  - For 7–9 → distribute evenly but always include "1/10" and "10/10".
`;