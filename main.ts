import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry: string = 'Nobody Touched Prod (the deploy log disagrees)';
const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || '/output';

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
