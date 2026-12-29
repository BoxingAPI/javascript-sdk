// Today's results, printed as they land. Works on the free key, at one call every half hour.
//
// Run: BOXING_API_KEY=... node examples/results-as-they-land.js
import { setTimeout as wait } from 'node:timers/promises';
import { BoxingAPI } from '../src/index.js';

const boxing = new BoxingAPI();
const seen = new Set();

for (;;) {
  for await (const bout of await boxing.results.today()) {
    if (seen.has(bout.id)) continue;
    seen.add(bout.id);
    console.log(`${bout.a.name} v ${bout.b.name}: ${[bout.winner?.name ?? bout.outcome, bout.method, bout.round].filter(Boolean).join(' ')}`);
  }
  await wait(30 * 60 * 1000);
}
