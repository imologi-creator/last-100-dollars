import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  "I'd spend $85 on a bulk bag of dry beans and white rice, and $15 on a sturdy metal can opener, because survival isn't about thriving on Wall Street—it's about waking up tomorrow with enough actual calories in my belly to figure out how to claw my way back to zero.";

const lineLength = [...LINE].length;
if (lineLength < 1 || lineLength > 280) {
  throw new Error(`Entry line must be 1-280 characters, got ${lineLength}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
chmodSync("/output/entry.txt", 0o644);
