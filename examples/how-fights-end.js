// Knockouts, stoppages and decisions, year by year. Needs the Archive plan.
//
// Run: BOXING_API_KEY=... node examples/how-fights-end.js 2010
import { BoxingAPI, APIError } from '../src/index.js';

const boxing = new BoxingAPI();
const since = Number(process.argv[2] ?? 2010);
const percent = share => `${((share ?? 0) * 100).toFixed(1)}%`;

try {
  const years = await boxing.stats.methods({ from_year: since });
  const rounds = await boxing.stats.rounds({ from_year: since });
  console.log('Year   Bouts  Stopped  Split decisions');
  for (const y of years.data) {
    console.log(y.year, String(y.bouts).padStart(7), percent(y.stoppage_share).padStart(8), String(y.sd).padStart(16));
  }
  console.log('\nThe round a stoppage comes in');
  for (const r of rounds.data) {
    console.log(`  ${String(r.round).padStart(2)}  ${'#'.repeat(Math.round((r.share ?? 0) * 100))} ${percent(r.share)}`);
  }
} catch (e) {
  if (!(e instanceof APIError)) throw e;
  console.error(`${e.status}: ${e.message}`);
  process.exitCode = 1;
}
