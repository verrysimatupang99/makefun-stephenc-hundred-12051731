const REQUIRED_PREFIXES = ["Name:", "Hook:", "Core loop:", "Why replay:"] as const;

export function validatePitchText(text: string): string[] {
  const problems: string[] = [];
  const lines = text.replace(/\n$/, "").split("\n");
  const bytes = Buffer.byteLength(text, "utf8");
  const words = text.trim().split(/\s+/).filter(Boolean).length;

  if (bytes < 1 || bytes > 800) problems.push(`entry must be 1..800 UTF-8 bytes, got ${bytes}`);
  if (text.trim().length === 0) problems.push("entry must not be only whitespace");
  if (lines.length !== 4) problems.push(`entry must have exactly 4 lines, got ${lines.length}`);

  lines.forEach((line, index) => {
    const prefix = REQUIRED_PREFIXES[index];
    if (prefix !== undefined && !line.startsWith(prefix)) {
      problems.push(`line ${index + 1} must start with ${JSON.stringify(prefix)}`);
    } else if (prefix !== undefined && line.slice(prefix.length).trim().length === 0) {
      problems.push(`line ${index + 1} must not be empty after ${JSON.stringify(prefix)}`);
    }
  });

  const hook = lines[1]?.slice(REQUIRED_PREFIXES[1].length).trim() ?? "";
  const hookSentenceEndings = hook.match(/[.!?](?=\s|$)/g) ?? [];
  if (hookSentenceEndings.length !== 1) {
    problems.push(`hook must be one clear sentence, got ${hookSentenceEndings.length} sentence endings`);
  }

  const coreLoop = lines[2] ?? "";
  if (!coreLoop.includes("first 30 seconds")) {
    problems.push("core loop must show what the player does in the first 30 seconds");
  }

  if (words > 120) problems.push(`entry must stay within 120 words, got ${words}`);
  return problems;
}
