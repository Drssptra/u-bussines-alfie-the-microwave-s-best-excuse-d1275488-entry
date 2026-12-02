// The Microwave's Best Excuse — a microwave explains why the food came out cold
// even though the plate kept spinning the whole time.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The magnetron quit on Tuesday, so now I just spin your soup around like a tour guide who forgot the heating part.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");
chmodSync(outFile, 0o644);
