export interface GamePitch {
  name: string;
  hook: string;
  coreLoop: string;
  whyReplay: string;
}

export const pitch: GamePitch = {
  name: "Loamwave",
  hook: "You are the last mole engineer in a flooding warren, solving tense spatial puzzles where no dirt disappears: each mound you pile can collapse tunnels, divert water, or shield nests.",
  coreLoop: "In the first 30 seconds, claw through loam toward three trapped pups, pack the loose dirt into a root dam, then reshape it when diverted floodwater races toward their nest.",
  whyReplay: "Each 3-minute rescue assembles its warren from 5 of 20 hand-built chambers, draws 4 of 16 animal species (voles panic) and 2 of 8 soils (clay seals, sand collapses), then varies the flood surge; because mounds keep steering water, early digging rewrites later chambers, while 12 dry-paw medals grade speed and safety.",
};

export function renderPitch(p: GamePitch): string {
  return [
    `Name: ${p.name}`,
    `Hook: ${p.hook}`,
    `Core loop: ${p.coreLoop}`,
    `Why replay: ${p.whyReplay}`,
  ].join("\n") + "\n";
}
