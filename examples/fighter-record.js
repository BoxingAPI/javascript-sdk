// A fighter's record and last ten bouts. Needs the Live plan.
//
// Run: BOXING_API_KEY=... node examples/fighter-record.js "naoya inoue"
import { BoxingAPI, APIError } from '../src/index.js';

const boxing = new BoxingAPI();
const wanted = process.argv[2] ?? 'naoya inoue';

/** What a bout was for this fighter, in words. */
const result = (bout, id) => {
  if (bout.winner) return bout.winner.id === id ? 'beat' : 'lost to';
  return bout.outcome === 'draw' ? 'drew with' : `${(bout.outcome ?? 'not known').replaceAll('_', ' ')} v`;
};

try {
  const [found] = (await boxing.fighters.list({ q: wanted })).data;
  if (!found) throw new Error(`No fighter found for ${wanted}`);
  const { data: fighter } = await boxing.fighters.get(found.id);
  const r = fighter.record;
  console.log(`${fighter.name}: ${r.wins} wins, ${r.losses} losses, ${r.draws} draws, ${r.wins_inside_distance} inside the distance\n`);
  for await (const bout of (await boxing.fighters.bouts(fighter.id, { kind: 'professional' })).items({ max: 10 })) {
    const other = bout.a.id === fighter.id ? bout.b : bout.a;
    console.log(`  ${bout.date}  ${result(bout, fighter.id)} ${other.name}, ${[bout.method, bout.round].filter(Boolean).join(' ')}`);
  }
} catch (e) {
  console.error(e instanceof APIError ? `${e.status}: ${e.message}` : e.message);
  process.exitCode = 1;
}
