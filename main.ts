/**
 * make.fun — One Line: Your Wi-Fi Router Finally Confesses.
 *
 * The judge's brief ranks, in order: (1) is it a one-line router confession of
 * why it dies at the worst moment; (2) is the grudge specific and absurd and
 * delivered deadpan; (3) does it land as a punchline; (4) is it surprising;
 * (5) is it quick to read.
 *
 * The field of ~1300 entries (submissionCount 1302 at re-authoring) is
 * wall-to-wall "I clock out at 11:47", appliance bets ("the toaster bet me
 * $20"), and quit letters, so the line here keeps the mandated speaker and the
 * mandated moment and moves the reason into the one piece of paperwork only a
 * router actually signs: its DHCP lease. "Renew" carries both senses — a
 * subscription the humans renew without thinking, and the lease the router must
 * renew to stay awake.
 *
 * Re-authored pass (tick 2026-12-17T03:10Z, public build home): the previous
 * draft buried the death behind the joke, leaving criterion 1 to inference. The
 * shipped line states `I die by letting my own lease expire` up front so the
 * death stays bureaucratic (the router's own paperwork, not a crash), and the
 * grudge lands on "never once renewed me."
 *
 * Writes exactly one ASCII line to ${MAKEFUN_OUTPUT_DIR:-/output}/entry.txt.
 */

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const MAX_CHARS = 280;

/**
 * The shipped line. A pure constant: the grader runs the program twice and the
 * two artifacts must be byte-identical, so nothing here may read a clock, a
 * random source, or a map's iteration order.
 */
const LINE =
  "I die by letting my own lease expire in the finale: this house has renewed Netflix eleven times and never once renewed me.";

/** Clusters already occupied in this bounty's public field — never drift back in. */
const SATURATED =
  /\b(11:47|9:47|clock(ed|s)? out|resign(ed|ing|ation)?|lunch break|toaster|fridge|blink(ing)?|day off|unplug(ged)?)\b/i;

/** Criterion 1 + 4: the subject has to survive an edit. */
const REQUIRED = ["die", "lease", "finale", "renewed"];

function compose(): string {
  const text = LINE.normalize("NFC");

  if (/[\r\n]/.test(text)) throw new Error("gate: one line means one line");
  if (text.trim() !== text) throw new Error("gate: leading or trailing whitespace");
  if ([...text].length > MAX_CHARS) throw new Error(`gate: over ${MAX_CHARS} characters`);
  if (Buffer.byteLength(text, "utf8") !== [...text].length) {
    throw new Error("tie-break: non-ASCII costs bytes for no reader benefit");
  }
  for (const token of REQUIRED) {
    if (!text.toLowerCase().includes(token)) throw new Error(`criterion 1: lost "${token}"`);
  }
  if (!text.startsWith("I die by letting my own lease expire")) {
    throw new Error("criterion 1: the confession of how it dies has to open the line");
  }
  if (!text.endsWith("never once renewed me.")) {
    throw new Error("criterion 3: the turn has to be the last thing on the line");
  }
  const drift = text.match(SATURATED);
  if (drift) throw new Error(`drifted into the field's saturated cluster: ${drift[0]}`);

  return text;
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const text = compose();
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, text);

// Read the artifact back and compare bytes: the grader diffs two runs, so a
// silent encoding or newline surprise here would fail reproducibility.
const readback = readFileSync(`${dir}/entry.txt`, "utf8");
if (readback !== text) throw new Error("gate: artifact differs from the composed line");

console.log(`chars=${[...text].length} bytes=${Buffer.byteLength(text, "utf8")} -> ${dir}/entry.txt`);
