// The champion and contenders of a division, body by body. Works on the free key.
//
// Run: BOXING_API_KEY=... node examples/rankings.js heavyweight
import { BoxingAPI } from '../src/index.js';

const boxing = new BoxingAPI();
const division = process.argv[2] ?? 'heavyweight';

for (const body of ['wbc', 'wba', 'ibf', 'wbo']) {
  const lists = await boxing.rankings.list({ body, division, women: false });
  for (const table of lists.data) {
    console.log(`\n${body.toUpperCase()} ${table.division}, ${table.month}\n  C  ${table.champion?.name ?? 'vacant'}`);
    for (const row of table.entries.slice(0, 10)) console.log(` ${String(row.rank).padStart(2)}  ${row.name}`);
  }
}
