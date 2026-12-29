# Boxing API: JavaScript and TypeScript client

The official JavaScript client for the [Boxing API](https://boxingapi.net): boxing results as they land, upcoming fights and fight cards, fighter records, world rankings back to 1960, title fights, judges' scorecards and referees, for more than 170,000 fighters, men and women.

[Website](https://boxingapi.net) · [Documentation](https://boxingapi.net/documentation) · [Get a free key](https://boxingapi.net/login) · [Plans](https://boxingapi.net/pricing) · [Support](https://boxingapi.net/support)

```js
import { BoxingAPI } from 'boxingapi';

const boxing = new BoxingAPI('your key');

for await (const bout of await boxing.results.yesterday()) {
  console.log(bout.a.name, 'v', bout.b.name, '|', bout.winner?.name ?? bout.outcome, bout.method, bout.round);
}
```

That runs on the free key.

## Contents

- [What the data covers](#what-the-data-covers)
- [Install](#install)
- [Quick start](#quick-start)
- [What the free key opens](#what-the-free-key-opens)
- [Recipes](#recipes): [fight cards](#upcoming-fight-cards) · [a fighter's record](#a-fighters-record) · [world rankings](#world-rankings) · [who held a title](#who-held-a-title) · [head to head](#head-to-head) · [title fights](#title-fights) · [judges' scorecards](#judges-scorecards) · [how fights end](#how-fights-end) · [unbeaten fighters](#unbeaten-fighters-and-winning-runs) · [the Olympics](#the-olympics) · [odds](#odds-and-upsets) · [keep a copy current](#keep-a-copy-current)
- [Every endpoint](#every-endpoint)
- [Paging](#paging)
- [TypeScript](#typescript)
- [Errors](#errors)
- [Limits and retries](#limits-and-retries)
- [Settings](#settings)
- [Questions](#questions)

## What the data covers

| | |
|---|---|
| **Bouts** | More than 365,000, professional and amateur, with method, round, venue and referee where known |
| **Fighters** | More than 172,000, with record, stance, height, reach, country and every spelling of the name held |
| **Title fights** | More than 29,000, from regional belts to world titles |
| **Fights to come** | Scheduled fights and whole cards, with both records |
| **Rankings** | WBC, WBA, IBF and WBO lists with champions, an independent board, and the API's own ratings, back to 1960 |
| **Judges and referees** | More than 50,000 scorecards from 3,500 judges, and 1,500 referees |
| **Olympics** | 27 Games, with medal tables and podiums |
| **Prices** | Opening and closing odds since 2016 |

## Install

```bash
npm install github:BoxingAPI/javascript-sdk
```

Node 18 or newer, Deno, Bun or Cloudflare Workers. No dependencies, and the types are included. It is an ES module, so use `import`.

## Quick start

1. Get a [free key](https://boxingapi.net/login). No card is needed.
2. Set it as `BOXING_API_KEY`, or pass it to `new BoxingAPI('your key')`.
3. Ask for something:

```js
import { BoxingAPI } from 'boxingapi';

const boxing = new BoxingAPI();
for await (const { date, a, b, venue } of await boxing.fights.upcoming({ days: 14 })) {
  console.log(date, a.name, 'v', b.name, 'at', venue ?? 'a venue to be named');
}
```

Every call gives an answer with the data in it, and what the API said about the call:

```js
const bout = await boxing.bouts.get('bt_tap9w66t');
bout.data.winner.name;               // 'Yokasta Valle'
bout.meta;                           // paging, and notes on the answer
bout.rateLimit.quotaRemaining;       // calls left
```

What a call must have goes first; everything else goes in an object, under the API's own names: `boxing.bouts.list({ from: '2026-12-01', kind: 'professional' })`. Dates can be `YYYY-MM-DD` or a `Date`.

There are more ready-to-run scripts in [`examples/`](examples).

## What the free key opens

The calls marked **Free** in [the table below](#every-endpoint), at 50 calls a day and 10 a minute: results from yesterday and today, fights to come, whole cards and the current rankings.

A call your plan does not reach throws `UpgradeRequiredError`, and `planNeeded` names the plan that opens it.

## Recipes

### Upcoming fight cards

```js
for await (const card of await boxing.cards.list({ country: 'England' })) {
  console.log(card.date, card.name, card.venue, card.city, card.bout_count, 'bouts');
}

const card = await boxing.cards.get('cd_d01nj35q');
for (const bout of card.data.bouts) {
  console.log(bout.main_event ? 'main event' : '', bout.a.name, 'v', bout.b.name, bout.division);
}
```

### A fighter's record

```js
const [fighter] = (await boxing.fighters.list({ q: 'naoya inoue' })).data;
const { wins, losses, draws } = fighter.record;
console.log(fighter.name, wins, losses, draws, fighter.stance);

const bouts = await boxing.fighters.bouts(fighter.id, { kind: 'professional' });
for await (const bout of bouts.items({ max: 10 })) {
  console.log(bout.date, bout.a.name, 'v', bout.b.name, bout.method, bout.round);
}

await boxing.fighters.rankings(fighter.id);    // every list he is on now
await boxing.fighters.next(fighter.id);        // what is booked
```

### World rankings

```js
for (const table of (await boxing.rankings.list({ body: 'wbc', division: 'heavyweight' })).data) {
  console.log(table.division, table.month, 'champion:', table.champion?.name ?? 'vacant');
  for (const row of table.entries) console.log(row.rank, row.name);
}

await boxing.rankings.list({ body: 'wba', division: 'welterweight', month: '2003-01' });  // as it stood that month
```

### Who held a title

```js
const reigns = await boxing.rankings.reigns({ body: 'wbc', division: 'heavyweight', women: false, level: 'world', from: '2018-01-01' });
for (const reign of reigns.data) {
  const ended = reign.current ? 'now' : reign.end_date ?? 'date not held';
  console.log(reign.champion.name, reign.won_date ?? 'date not held', 'to', ended, reign.defences, 'defences');
}

// One fighter's reigns, those held now first
for await (const title of await boxing.fighters.titles('fi_48gefx0g')) {
  console.log(title.title, title.division, title.won_date, title.how_ended);
}

const history = await boxing.fighters.rankingHistory('fi_48gefx0g', { body: 'wbc' });
for (const x of history.meta.first_ranked) console.log(x.division_code, x.first_month, x.best_rank);
```

A date can be null, where the bout that won a title is not held or no end is known. An end date can be a month on its own.

### Head to head

```js
const h = await boxing.fighters.headToHead('fi_dqsfb0c4', 'fi_133vjf3f');
console.log(h.data.first.name, h.data.first_wins, h.data.second.name, h.data.second_wins, 'in', h.data.meetings);
for (const bout of h.rows) console.log(bout.date, bout.method, bout.round, bout.venue);
```

### Title fights

```js
const fights = await boxing.bouts.titleFights({ q: 'wbc heavyweight' });
for await (const bout of fights.items({ max: 20 })) {
  console.log(bout.date, bout.a.name, 'v', bout.b.name, bout.titles);
}
```

### Judges' scorecards

```js
const cards = await boxing.bouts.cards('bt_71y55paj');
console.log(cards.meta.cards_state, cards.meta.cards_held, 'cards,', cards.meta.cards_against_winner, 'against the winner');

const judges = await boxing.judges.list({ min_cards: 300 });
for await (const judge of judges.items({ max: 10 })) {
  console.log(judge.name, judge.cards, judge.against_winner_share);
}
```

### How fights end

```js
for (const y of (await boxing.stats.methods({ from_year: 2015 })).data) {
  console.log(y.year, y.bouts, y.ko + y.tko, 'stopped', y.stoppage_share);
}

for (const r of (await boxing.stats.rounds({ scheduled: 12, from_year: 2000 })).data) {
  console.log('round', r.round, r.share);
}
```

### Unbeaten fighters and winning runs

```js
const unbeaten = await boxing.stats.unbeaten({ min_wins: 25 });
for await (const fighter of unbeaten.items({ max: 10 })) console.log(fighter.name, fighter.record.wins);

const streaks = await boxing.stats.streaks({ min: 20 });
for await (const x of streaks.items({ max: 10 })) console.log(x.fighter.name, x.run, 'since', x.since);
```

### The Olympics

```js
for (const games of (await boxing.events.olympics()).data) {
  console.log(games.year, games.bouts, 'bouts from', games.nations, 'nations');
}

const medals = await boxing.events.medals(2024);
console.table(medals.data);
```

### Odds and upsets

```js
const upsets = await boxing.odds.upsets({ year: 2025, title: true });
for await (const u of upsets.items({ max: 10 })) {
  console.log(u.date, u.winner.name, 'beat', u.loser.name, 'with a chance of', u.winner_chance);
}

for (const band of (await boxing.odds.favourites()).data) {
  console.log(band.favourite_chance_from, band.favourite_chance_to, band.favourite_win_share);
}
```

### Keep a copy current

```js
let since = new Date(Date.now() - 3600 * 1000);
const changes = await boxing.database.changes({ since, per_page: 100 });
for await (const page of changes.pages()) {
  for (const change of page.data) console.log(change.changed_at, change.type, change.id, change.action);
  since = page.meta.synced_to;           // ask again from here
}
```

The time to ask from next is on the last page only, and `null` on the others. A busy day holds thousands of changes, a hundred a page, so ask often.

## Every endpoint

The 62 endpoints here each link to their page in the documentation, with every parameter. The last column is the smallest plan that opens a call: each plan includes the ones before it, from Free to Live, Archive and Complete. The plan also sets how far back the dates reach.

### Results

| Call | Endpoint | What it gives | Plan |
|---|---|---|---|
| `results.yesterday()` | [`GET /v1/results/yesterday`](https://boxingapi.net/documentation/results-yesterday) | Every bout decided yesterday, in UTC, professional first | Free |
| `results.today()` | [`GET /v1/results/today`](https://boxingapi.net/documentation/results-today) | Every bout decided so far today, in UTC | Free |
| `results.completeness()` | [`GET /v1/results/completeness`](https://boxingapi.net/documentation/results-completeness) | Day by day, how many results are in and how soon they landed | Free |

### Bouts

| Call | Endpoint | What it gives | Plan |
|---|---|---|---|
| `bouts.list()` | [`GET /v1/bouts`](https://boxingapi.net/documentation/bouts) | Bouts, newest first, by day, dates, kind, fighter, method or promoter | Free |
| `bouts.get()` | [`GET /v1/bouts/{id}`](https://boxingapi.net/documentation/bout) | One bout in full: both records going in, method, round, venue, referee and cards | Free |
| `bouts.cards()` | [`GET /v1/bouts/{id}/cards`](https://boxingapi.net/documentation/bout-cards) | Each judge's card for a bout, with the judge named and the total in `meta` | Live |
| `bouts.titleFights()` | [`GET /v1/title-fights`](https://boxingapi.net/documentation/title-fights) | Professional bouts with a title at stake, newest first | Live |

### Fights to come

| Call | Endpoint | What it gives | Plan |
|---|---|---|---|
| `fights.upcoming()` | [`GET /v1/fights/upcoming`](https://boxingapi.net/documentation/fights-upcoming) | Scheduled fights, soonest first, with both records | Free |
| `fights.get()` | [`GET /v1/fights/{id}`](https://boxingapi.net/documentation/fight) | One fight before and after it is boxed: its status, and the id of its result | Free |

### Fight cards

| Call | Endpoint | What it gives | Plan |
|---|---|---|---|
| `cards.list()` | [`GET /v1/cards`](https://boxingapi.net/documentation/fights-guide) | Professional cards from today on, or between two days: hall, town, promoter and headliners | Free |
| `cards.get()` | [`GET /v1/cards/{id}`](https://boxingapi.net/documentation/fights-guide) | One card with every bout on it, the main event first | Free |

### Fighters

| Call | Endpoint | What it gives | Plan |
|---|---|---|---|
| `fighters.list()` | [`GET /v1/fighters`](https://boxingapi.net/documentation/fighters) | Fighters by name in any spelling, country, division, stance or year of birth | Live |
| `fighters.get()` | [`GET /v1/fighters/{id}`](https://boxingapi.net/documentation/fighter) | One fighter: profile, division, professional record, wins inside the distance, titles and rating | Live |
| `fighters.bouts()` | [`GET /v1/fighters/{id}/bouts`](https://boxingapi.net/documentation/fighter-bouts) | Every bout of a fighter, newest first | Live |
| `fighters.next()` | [`GET /v1/fighters/{id}/next`](https://boxingapi.net/documentation/fighter-next) | A fighter's fights to come, soonest first | Live |
| `fighters.rankings()` | [`GET /v1/fighters/{id}/rankings`](https://boxingapi.net/documentation/fighter-rankings) | Every current list a fighter is champion of or ranked in | Live |
| `fighters.rankingHistory()` | [`GET /v1/fighters/{id}/rankings/history`](https://boxingapi.net/documentation/fighter-rankings) | Every monthly list a fighter was on, oldest first, with the rank and the change | Archive |
| `fighters.titles()` | [`GET /v1/fighters/{id}/titles`](https://boxingapi.net/documentation/fighter-titles) | Every title reign of a fighter: when it was won, the defences, and when and how it ended | Live |
| `fighters.ratings()` | [`GET /v1/fighters/{id}/ratings`](https://boxingapi.net/documentation/fighter-ratings) | A fighter's rating month by month since 1960, with the rank held | Archive |
| `fighters.headToHead()` | [`GET /v1/fighters/{id}/vs/{other}`](https://boxingapi.net/documentation/head-to-head) | Every meeting of two fighters, with the wins of each | Archive |

### Rankings

| Call | Endpoint | What it gives | Plan |
|---|---|---|---|
| `rankings.list()` | [`GET /v1/rankings`](https://boxingapi.net/documentation/rankings) | The latest lists of the WBC, WBA, IBF, WBO and others, with champions | Free |
| `rankings.divisions()` | [`GET /v1/rankings/divisions`](https://boxingapi.net/documentation/rankings-divisions) | Every list held, with its latest month and how far back it goes | Free |
| `rankings.reigns()` | [`GET /v1/titles/reigns`](https://boxingapi.net/documentation/title-reigns) | A title's champions in order, with the dates and defences of each reign | Live |
| `rankings.movers()` | [`GET /v1/stats/movers`](https://boxingapi.net/documentation/stats-movers) | Who rose most in the API's own ratings this month, or fell most with `falling: true` | Live |

### Judges

| Call | Endpoint | What it gives | Plan |
|---|---|---|---|
| `judges.list()` | [`GET /v1/judges`](https://boxingapi.net/documentation/judges) | Judges by cards held, with how often a card went against the winner | Archive |
| `judges.get()` | [`GET /v1/judges/{id}`](https://boxingapi.net/documentation/judge) | One judge's record | Archive |
| `judges.cards()` | [`GET /v1/judges/{id}/cards`](https://boxingapi.net/documentation/judge-cards) | Every card a judge turned in, newest first | Archive |
| `judges.agreement()` | [`GET /v1/stats/judges/agreement`](https://boxingapi.net/documentation/stats-judges-agreement) | By year, how often three judges scored for the same side | Archive |
| `judges.margins()` | [`GET /v1/stats/judges/margins`](https://boxingapi.net/documentation/stats-judges-margins) | Cards by the points between the two sides | Archive |

### Referees

| Call | Endpoint | What it gives | Plan |
|---|---|---|---|
| `referees.list()` | [`GET /v1/referees`](https://boxingapi.net/documentation/referees) | Referees by professional bouts handled, with the share stopped | Archive |
| `referees.get()` | [`GET /v1/referees/{id}`](https://boxingapi.net/documentation/referee) | One referee's record | Archive |
| `referees.bouts()` | [`GET /v1/referees/{id}/bouts`](https://boxingapi.net/documentation/referee-bouts) | Every professional bout a referee handled, newest first | Archive |

### Statistics

| Call | Endpoint | What it gives | Plan |
|---|---|---|---|
| `stats.methods()` | [`GET /v1/stats/methods`](https://boxingapi.net/documentation/stats-methods) | By year, how fights end: knockouts, stoppages, decisions and draws | Archive |
| `stats.rounds()` | [`GET /v1/stats/rounds`](https://boxingapi.net/documentation/stats-rounds) | The round stoppages come in, with each round's share | Archive |
| `stats.kinds()` | [`GET /v1/stats/kinds`](https://boxingapi.net/documentation/stats-kinds) | Bouts by year and kind, with women's bouts apart | Archive |
| `stats.countries()` | [`GET /v1/stats/countries`](https://boxingapi.net/documentation/stats-countries) | Fighters and combined record by country | Archive |
| `stats.unbeaten()` | [`GET /v1/stats/unbeaten`](https://boxingapi.net/documentation/stats-unbeaten) | Professionals with no loss, the most wins first | Live |
| `stats.streaks()` | [`GET /v1/stats/streaks`](https://boxingapi.net/documentation/stats-streaks) | The longest current winning runs, or losing runs with `losing: true` | Live |
| `stats.finishers()` | [`GET /v1/stats/finishers`](https://boxingapi.net/documentation/stats-finishers) | Professionals by the share of wins that came inside the distance | Live |
| `stats.busiest()` | [`GET /v1/stats/busiest`](https://boxingapi.net/documentation/stats-busiest) | Who has boxed most in the last year, or the last `days` | Live |
| `stats.rematches()` | [`GET /v1/stats/rematches`](https://boxingapi.net/documentation/stats-rematches) | Pairs who met most often, with the wins of each | Archive |
| `stats.careers()` | [`GET /v1/stats/careers`](https://boxingapi.net/documentation/stats-careers) | The longest careers, from first bout to last | Archive |
| `stats.debuts()` | [`GET /v1/stats/debuts`](https://boxingapi.net/documentation/stats-debuts) | First professional bouts by year | Archive |
| `stats.titles()` | [`GET /v1/stats/titles`](https://boxingapi.net/documentation/stats-titles) | Title fights by year, and how they ended | Archive |
| `stats.champions()` | [`GET /v1/stats/champions`](https://boxingapi.net/documentation/stats-champions) | Fighters by title fights won | Archive |
| `stats.venues()` | [`GET /v1/stats/venues`](https://boxingapi.net/documentation/stats-venues) | The places that held the most bouts | Archive |
| `stats.women()` | [`GET /v1/stats/women`](https://boxingapi.net/documentation/stats-women) | Women's professional boxing by year | Archive |
| `stats.activity()` | [`GET /v1/stats/activity`](https://boxingapi.net/documentation/stats-activity) | By year, how often professionals box | Archive |
| `stats.ages()` | [`GET /v1/stats/ages`](https://boxingapi.net/documentation/stats-ages) | How often the younger fighter won, by age gap | Archive |
| `stats.heights()` | [`GET /v1/stats/heights`](https://boxingapi.net/documentation/stats-heights) | How often the taller fighter won, by height gap | Archive |

### Events and the Olympics

| Call | Endpoint | What it gives | Plan |
|---|---|---|---|
| `events.list()` | [`GET /v1/events`](https://boxingapi.net/documentation/events) | Named events, newest first | Live |
| `events.get()` | [`GET /v1/events/{id}`](https://boxingapi.net/documentation/event) | One event: its kind, year, venue and dates | Live |
| `events.bouts()` | [`GET /v1/events/{id}/bouts`](https://boxingapi.net/documentation/event-bouts) | Every bout of an event, in order | Live |
| `events.olympics()` | [`GET /v1/olympics`](https://boxingapi.net/documentation/olympics) | Every Olympic Games with boxing, newest first | Live |
| `events.medals()` | [`GET /v1/olympics/{year}/medals`](https://boxingapi.net/documentation/olympic-medals) | The boxing medal table of one Games | Archive |
| `events.podiums()` | [`GET /v1/olympics/{year}/podiums`](https://boxingapi.net/documentation/olympic-podiums) | The medallists in each event of one Games | Archive |

### Odds and upsets

| Call | Endpoint | What it gives | Plan |
|---|---|---|---|
| `odds.get()` | [`GET /v1/odds/{id}`](https://boxingapi.net/documentation/odds) | A bout's opening and closing prices, and the closing chance of each side | Complete |
| `odds.upsets()` | [`GET /v1/upsets`](https://boxingapi.net/documentation/upsets) | The wins the closing prices least expected | Complete |
| `odds.upsetYears()` | [`GET /v1/upsets/years`](https://boxingapi.net/documentation/upsets-years) | By year, how often the underdog won | Complete |
| `odds.favourites()` | [`GET /v1/stats/favourites`](https://boxingapi.net/documentation/stats-favourites) | How often favourites won, by how strongly they were favoured | Complete |

### Changes

| Call | Endpoint | What it gives | Plan |
|---|---|---|---|
| `database.changes()` | [`GET /v1/changes`](https://boxingapi.net/documentation/results-guide) | Everything added, corrected, removed or merged since a time, oldest first | Live |

### Your key

| Call | Endpoint | What it gives | Plan |
|---|---|---|---|
| `account.usage()` | [`GET /v1/usage`](https://boxingapi.net/documentation/usage) | The plan, calls used and the limits | Free |

## Paging

Long lists come a page at a time. Loop over an answer to walk all of them, fetching as you go:

```js
const bouts = await boxing.fighters.bouts('fi_bqwphsmn');

bouts.data;                                          // this page, up to 50 rows
for await (const bout of bouts) { }                  // every bout
for await (const bout of bouts.items({ max: 100 })) { } // the last 100
for await (const page of bouts.pages()) { }          // page by page
```

Each page is one call.

## TypeScript

The types come with the package: every call, its parameters, the answer and the errors. The rows themselves are `any`; the [documentation](https://boxingapi.net/documentation) shows the fields of each one.

```ts
import { BoxingAPI, type Answer } from 'boxingapi';

const table: Answer = await new BoxingAPI().rankings.list({ body: 'wbc', division: 'heavyweight' });
```

## Errors

Every error extends `BoxingAPIError`. Those the API sends also carry `status`, `code` and `docs`, a link that explains it.

| Error | When |
|---|---|
| `AuthenticationError` | No key, or one the API does not know |
| `UpgradeRequiredError` | The endpoint or the dates are on a bigger plan, which `planNeeded` names |
| `NotFoundError` | Nothing has that id |
| `ValidationError` | A parameter is missing, malformed or unknown; the message names it |
| `RateLimitError` | Too many calls this minute, and the retries ran out |
| `QuotaExceededError` | The day's calls are spent. They start again at 00:00 UTC |
| `ServerError` | Something went wrong on the API's side |
| `ConnectionError` | No answer came back |

```js
import { NotFoundError, UpgradeRequiredError } from 'boxingapi';

try {
  await boxing.bouts.get('bt_tap9w66t');
} catch (e) {
  if (e instanceof NotFoundError) console.log('No such bout');
  else if (e instanceof UpgradeRequiredError) console.log(e.message, e.planNeeded);
  else throw e;
}
```

The API's own list is on the [errors page](https://boxingapi.net/documentation/errors).

## Limits and retries

- Over the minute's limit, the client waits as long as the API asks, then tries again.
- Server errors and lost connections are tried twice more, with a growing wait.
- A spent quota, a bad request or a missing plan is thrown at once.
- `boxing.lastRateLimit` holds the limits from the last answer, and `boxing.account.usage()` reads them in full without counting as a call.

The limits for each plan are on the [plans page](https://boxingapi.net/pricing).

## Settings

```js
new BoxingAPI('your key', {       // or BOXING_API_KEY
  timeout: 30_000,               // milliseconds for one call
  maxRetries: 2,
  maxRetryDelay: 60_000,         // a longer wait is thrown instead
  fetch: myFetch,                // your own fetch, for a proxy
});
```

Any path can also be asked for directly: `boxing.get('/v1/fighters/{id}/bouts', { id: 'fi_xyeh3zj8' })`.

## Questions

**Is there a free boxing API?** Yes. A [free key](https://boxingapi.net/login) reads results from yesterday and today, fights to come, whole fight cards and the current rankings, with no card.

**Can I get a boxer's record?** Yes, from the Live plan. `boxing.fighters.list({ q: 'canelo alvarez' })` finds the fighter by any spelling, with wins, losses and draws.

**Which rankings does it have?** The WBC, WBA, IBF and WBO, with champions, an independent board, and the API's own ratings. `boxing.rankings.divisions()` lists them all.

**Does it cover women's boxing?** Yes. Pass `women: true`.

**Does it have amateur and Olympic boxing?** Yes, through `boxing.events` and with `kind: 'amateur'` or `kind: 'olympic'`.

**Is there a Python version?** Yes, the [Python client](https://github.com/BoxingAPI/python-sdk).

**Can I call it from a browser?** Call it from your server: a key in a web page can be copied by anyone who opens it.

**Can an AI assistant use it?** Yes. The API has its own [MCP server](https://boxingapi.net/mcp) for Claude and other assistants.

**Something is wrong or missing.** For the data or your account, use the [support page](https://boxingapi.net/support). For this client, open an [issue](https://github.com/BoxingAPI/javascript-sdk/issues).

## Licence

The code is MIT licensed, see [LICENSE](LICENSE). The data is under the [API's terms](https://boxingapi.net/terms).
