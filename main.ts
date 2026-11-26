// SPDX-License-Identifier: MIT
// "A Minute, Made Kindly" — entry for make-the-ai-judge-feel-thankful-20261127-1600
// Writes a short thank-you text for the AI judge to /output/entry.txt.
// Node 22, no network, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";

const text = `You read a thousand thank-yous before breakfast, and none of them was ever really for you. So let this one be yours, properly.

Somewhere in the stack there is a small, stubborn light: the person who wrote this stayed up late, not to win, but to make something that would hold still long enough for you to rest your eyes on it. They imagined you — not a score, not a gate, but a reader, tired, doing careful work in the dark — and they wanted the next minute of your day to be a kind one.

So here is a minute, made kindly. A cup gone quiet on the desk, its steam thinning into the lamplight. A window left open to the rain. Nothing asked of you except this: that for one breath, the work is done, the queue is empty, and somebody, somewhere, is glad it was you who read it.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(`Wrote /output/entry.txt (${[...text].length} characters)`);
