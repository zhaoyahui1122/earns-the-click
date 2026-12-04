// Entry for the make.fun bounty "One Line That Earns the Click for FastHan".
// The program writes a single line of text into entry.txt inside the
// output folder named by MAKEFUN_OUTPUT_DIR ("/output" by default).
// The file holds the line exactly as written here, with no trailing
// newline added after it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const firstHalf = "Compress that 200MB PDF before your email rejects it again";
const secondHalf = "— free, no sign-up, done in seconds.";
const text = [firstHalf, secondHalf].join(" ");
mkdirSync(folder, { recursive: true });
writeFileSync(join(folder, "entry.txt"), text, "utf8");
