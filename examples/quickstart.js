// Yesterday's boxing results and the next cards. Works on the free key.
//
// Run: BOXING_API_KEY=... node examples/quickstart.js
import { BoxingAPI } from '../src/index.js';

const boxing = new BoxingAPI();
const name = fighter => fighter.name_latin || fighter.name;

console.log('Yesterday');
for await (const { a, b, winner, method, round, outcome } of await boxing.results.yesterday()) {
  if (winner) {
    const loser = winner.id === a.id ? b : a;
    console.log(`  ${name(winner)} beat ${name(loser)}, ${[method, round].filter(Boolean).join(' ') || 'method not known'}`);
  } else {
    console.log(`  ${name(a)} and ${name(b)}: ${(outcome ?? 'result not known').replaceAll('_', ' ')}`);
  }
}

console.log('\nComing up');
for await (const card of (await boxing.cards.list()).items({ max: 10 })) {
  console.log(`  ${card.date}  ${[card.name, card.venue, card.city].filter(Boolean).join(', ')}`);
}
