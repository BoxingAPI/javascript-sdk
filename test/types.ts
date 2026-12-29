// Read by tsc, never run: the types agree with how the client is used.
import { BoxingAPI, UpgradeRequiredError, type Answer, type RateLimit } from 'boxingapi';

const boxing = new BoxingAPI('...', { timeout: 5000 });
const answer: Answer = await boxing.bouts.list({ from: new Date(), to: '2026-01-31', per_page: 5 });
for await (const x of answer.items({ max: 3 })) console.log(x.id);
for await (const page of answer.pages()) console.log(page.rows.length, page.nextCursor);
const limits: RateLimit | null = boxing.lastRateLimit;
await boxing.bouts.get('a');
// @ts-expect-error an id is required
await boxing.bouts.get();
// @ts-expect-error not a parameter this endpoint takes
await boxing.bouts.list({ nonsense: 3 });
try {
  await boxing.get('/v1/fighters/{id}/bouts', { id: 'fi_xyeh3zj8' });
} catch (e) {
  if (e instanceof UpgradeRequiredError) console.log(e.planNeeded, limits?.remaining);
}
