export declare const VERSION: string;
export declare const BASE_URL: string;

/** The key's limits as an answer reported them. Null where the answer did not say. */
export interface RateLimit {
  /** Calls a minute on this plan. */
  limit: number | null;
  /** Calls left this minute. */
  remaining: number | null;
  /** `X-RateLimit-Reset`, as the API sent it. */
  reset: number | null;
  /** Calls left today on the free key, or this month on a paid plan. */
  quotaRemaining: number | null;
}

/** One answer: `data`, `meta`, and for lists every page after it. The documentation shows the fields of each one. */
export declare class Answer<T = any> implements AsyncIterable<any> {
  data: T;
  meta: Record<string, any>;
  readonly headers: Headers;
  readonly rateLimit: RateLimit;
  /** The rows of this page. */
  readonly rows: any[];
  /** Where the next page starts, or null on the last one. */
  readonly nextCursor: string | null;
  readonly hasMore: boolean;
  /** The next page, or null on the last one. */
  nextPage(): Promise<Answer<T> | null>;
  /** Every page, this one first. */
  pages(): AsyncGenerator<Answer<T>, void, undefined>;
  /** Every row of every page, fetched as you go. */
  items(options?: { max?: number }): AsyncGenerator<any, void, undefined>;
  [Symbol.asyncIterator](): AsyncGenerator<any, void, undefined>;
  toJSON(): { data: T; meta: Record<string, any> };
}

export interface Options {
  baseUrl?: string;
  /** Milliseconds for one call. 30000 when left out. */
  timeout?: number;
  /** 2 when left out. */
  maxRetries?: number;
  /** Milliseconds. A longer wait is thrown instead. 60000 when left out. */
  maxRetryDelay?: number;
  /** Your own fetch, for a proxy or a test. */
  fetch?: typeof fetch;
}

export type Params = Record<string, string | number | boolean | Date | string[] | Record<string, any> | null | undefined>;

export declare class BoxingAPI {
  /** Your key, or BOXING_API_KEY from the environment. Get one at https://boxingapi.net/login */
  constructor(apiKey?: string, options?: Options);
  readonly baseUrl: string;
  /** The limits the last answer reported, or null before the first call. */
  lastRateLimit: RateLimit | null;
  readonly results: Results;
  readonly bouts: Bouts;
  readonly fights: Fights;
  readonly cards: Cards;
  readonly fighters: Fighters;
  readonly rankings: Rankings;
  readonly judges: Judges;
  readonly referees: Referees;
  readonly stats: Stats;
  readonly events: Events;
  readonly odds: Odds;
  readonly database: Database;
  readonly account: Account;
  /** Any GET path: `boxing.get('/v1/fighters/{id}/bouts', { id: 'fi_xyeh3zj8' })`. */
  get(path: string, params?: Params): Promise<Answer>;
  buildUrl(path: string, params?: Params): string;
}

/** Results as they land. */
export interface Results {
  /** `GET /v1/results/yesterday`: every bout decided yesterday, in UTC, professional first. Plan: Free. */
  yesterday(options?: { kind?: string; per_page?: number; page?: number; cursor?: string }): Promise<Answer>;
  /** `GET /v1/results/today`: every bout decided so far today, in UTC. Plan: Free. */
  today(options?: { kind?: string; per_page?: number; page?: number; cursor?: string }): Promise<Answer>;
  /** `GET /v1/results/completeness`: day by day, how many results are in and how soon they landed. Not counted as a call. Plan: Free. */
  completeness(options?: { days?: number }): Promise<Answer>;
}

/** Bouts: results, title fights and judges' cards. */
export interface Bouts {
  /** `GET /v1/bouts`: bouts, newest first, by day, dates, kind, fighter, method or promoter. The plan sets how far back it reads. Plan: Free. */
  list(options?: { date?: string | Date; from?: string | Date; to?: string | Date; kind?: string; fighter?: string; women?: boolean; method?: string; disputed?: boolean; promoter?: string; division?: string; title_body?: string; title_level?: string; per_page?: number; page?: number; cursor?: string }): Promise<Answer>;
  /** `GET /v1/bouts/{id}`: one bout in full: both records going in, method, round, venue, referee and cards. Plan: Free. */
  get(boutId: string): Promise<Answer>;
  /** `GET /v1/bouts/{id}/cards`: each judge's card for a bout, with the judge named and the total in `meta`. Plan: Live. */
  cards(boutId: string): Promise<Answer>;
  /** `GET /v1/title-fights`: professional bouts with a title at stake, newest first. `q` matches the title, such as `wbc heavyweight`. Plan: Live. */
  titleFights(options?: { q?: string; from?: string | Date; to?: string | Date; fighter?: string; women?: boolean; division?: string; title_body?: string; title_level?: string; sort?: string; per_page?: number; page?: number; cursor?: string }): Promise<Answer>;
}

/** Fights to come. */
export interface Fights {
  /** `GET /v1/fights/upcoming`: scheduled fights, soonest first, with both records. Prices need the Live plan. Plan: Free. */
  upcoming(options?: { days?: number; per_page?: number; page?: number; cursor?: string }): Promise<Answer>;
  /** `GET /v1/fights/{id}`: one fight before and after it is boxed: its status, and the id of its result. Plan: Free. */
  get(fightId: string): Promise<Answer>;
}

/** Fight cards as whole events. */
export interface Cards {
  /** `GET /v1/cards`: professional cards from today on, or between two days: hall, town, promoter and headliners. Plan: Free. */
  list(options?: { from?: string | Date; to?: string | Date; country?: string; venue?: string; promoter?: string; fighter?: string; per_page?: number; page?: number; cursor?: string }): Promise<Answer>;
  /** `GET /v1/cards/{id}`: one card with every bout on it, the main event first. Plan: Free. */
  get(cardId: string): Promise<Answer>;
}

/** Fighters: records, bouts, rankings and head to head. */
export interface Fighters {
  /** `GET /v1/fighters`: fighters by name in any spelling, country, division, stance or year of birth. Plan: Live. */
  list(options?: { q?: string; country?: string; division?: string; sex?: string; stance?: string; born_year?: number; active?: boolean; per_page?: number; page?: number; cursor?: string }): Promise<Answer>;
  /** `GET /v1/fighters/{id}`: one fighter: profile, division, professional record, wins inside the distance, titles and rating. Plan: Live. */
  get(fighterId: string): Promise<Answer>;
  /** `GET /v1/fighters/{id}/bouts`: every bout of a fighter, newest first. Plan: Live. */
  bouts(fighterId: string, options?: { kind?: string; per_page?: number; page?: number; cursor?: string }): Promise<Answer>;
  /** `GET /v1/fighters/{id}/next`: a fighter's fights to come, soonest first. Plan: Live. */
  next(fighterId: string): Promise<Answer>;
  /** `GET /v1/fighters/{id}/rankings`: every current list a fighter is champion of or ranked in. Plan: Live. */
  rankings(fighterId: string): Promise<Answer>;
  /** `GET /v1/fighters/{id}/rankings/history`: every monthly list a fighter was on, oldest first, with the rank and the change. `meta` holds the first month and best rank with each body. Plan: Archive. */
  rankingHistory(fighterId: string, options?: { body?: string; division?: string; from?: string | Date; to?: string | Date; per_page?: number; page?: number; cursor?: string }): Promise<Answer>;
  /** `GET /v1/fighters/{id}/titles`: every title reign of a fighter: when it was won, the defences, and when and how it ended. `current: true` gives those held now. Plan: Live. */
  titles(fighterId: string, options?: { body?: string; division?: string; level?: string; current?: boolean; per_page?: number; page?: number; cursor?: string }): Promise<Answer>;
  /** `GET /v1/fighters/{id}/ratings`: a fighter's rating month by month since 1960, with the rank held. Plan: Archive. */
  ratings(fighterId: string, options?: { interval?: string; per_page?: number; page?: number; cursor?: string }): Promise<Answer>;
  /** `GET /v1/fighters/{id}/vs/{other}`: every meeting of two fighters, with the wins of each. Plan: Archive. */
  headToHead(fighterId: string, opponentId: string): Promise<Answer>;
}

/** Ranking lists. */
export interface Rankings {
  /** `GET /v1/rankings`: the latest lists of the WBC, WBA, IBF, WBO and others, with champions. `month` needs the Archive plan. Plan: Free. */
  list(options?: { body?: string; division?: string; women?: boolean; month?: string; per_page?: number; page?: number; cursor?: string }): Promise<Answer>;
  /** `GET /v1/rankings/divisions`: every list held, with its latest month and how far back it goes. Plan: Free. */
  divisions(): Promise<Answer>;
  /** `GET /v1/titles/reigns`: a title's champions in order, with the dates and defences of each reign. Plan: Live. */
  reigns(options?: { body?: string; division?: string; women?: boolean; level?: string; from?: string | Date; to?: string | Date; per_page?: number; page?: number; cursor?: string }): Promise<Answer>;
  /** `GET /v1/stats/movers`: who rose most in the API's own ratings this month, or fell most with `falling: true`. Plan: Live. */
  movers(options?: { falling?: boolean; women?: boolean; per_page?: number; page?: number; cursor?: string }): Promise<Answer>;
}

/** Judges and their cards. */
export interface Judges {
  /** `GET /v1/judges`: judges by cards held, with how often a card went against the winner. Plan: Archive. */
  list(options?: { q?: string; active?: boolean; min_cards?: number; per_page?: number; page?: number; cursor?: string }): Promise<Answer>;
  /** `GET /v1/judges/{id}`: one judge's record. Plan: Archive. */
  get(judgeId: string): Promise<Answer>;
  /** `GET /v1/judges/{id}/cards`: every card a judge turned in, newest first. Plan: Archive. */
  cards(judgeId: string, options?: { per_page?: number; page?: number; cursor?: string }): Promise<Answer>;
  /** `GET /v1/stats/judges/agreement`: by year, how often three judges scored for the same side. Plan: Archive. */
  agreement(options?: { from_year?: number; to_year?: number }): Promise<Answer>;
  /** `GET /v1/stats/judges/margins`: cards by the points between the two sides. Plan: Archive. */
  margins(options?: { from_year?: number; to_year?: number }): Promise<Answer>;
}

/** Referees. */
export interface Referees {
  /** `GET /v1/referees`: referees by professional bouts handled, with the share stopped. Plan: Archive. */
  list(options?: { q?: string; min_bouts?: number; per_page?: number; page?: number; cursor?: string }): Promise<Answer>;
  /** `GET /v1/referees/{id}`: one referee's record. Plan: Archive. */
  get(refereeId: string): Promise<Answer>;
  /** `GET /v1/referees/{id}/bouts`: every professional bout a referee handled, newest first. Plan: Archive. */
  bouts(refereeId: string, options?: { per_page?: number; page?: number; cursor?: string }): Promise<Answer>;
}

/** Questions asked of the whole archive. */
export interface Stats {
  /** `GET /v1/stats/methods`: by year, how fights end: knockouts, stoppages, decisions and draws. Plan: Archive. */
  methods(options?: { kind?: string; from_year?: number; to_year?: number; women?: boolean }): Promise<Answer>;
  /** `GET /v1/stats/rounds`: the round stoppages come in, with each round's share. Plan: Archive. */
  rounds(options?: { from_year?: number; to_year?: number; scheduled?: number; title?: boolean; women?: boolean }): Promise<Answer>;
  /** `GET /v1/stats/kinds`: bouts by year and kind, with women's bouts apart. Plan: Archive. */
  kinds(options?: { kind?: string; from_year?: number; to_year?: number }): Promise<Answer>;
  /** `GET /v1/stats/countries`: fighters and combined record by country. Plan: Archive. */
  countries(options?: { q?: string; min_fighters?: number; sort?: string; per_page?: number; page?: number; cursor?: string }): Promise<Answer>;
  /** `GET /v1/stats/unbeaten`: professionals with no loss, the most wins first. Plan: Live. */
  unbeaten(options?: { min_wins?: number; active?: boolean; women?: boolean; per_page?: number; page?: number; cursor?: string }): Promise<Answer>;
  /** `GET /v1/stats/streaks`: the longest current winning runs, or losing runs with `losing: true`. Plan: Live. */
  streaks(options?: { min?: number; losing?: boolean; active?: boolean; women?: boolean; per_page?: number; page?: number; cursor?: string }): Promise<Answer>;
  /** `GET /v1/stats/finishers`: professionals by the share of wins that came inside the distance. Plan: Live. */
  finishers(options?: { min_wins?: number; active?: boolean; women?: boolean; sort?: string; per_page?: number; page?: number; cursor?: string }): Promise<Answer>;
  /** `GET /v1/stats/busiest`: who has boxed most in the last year, or the last `days`. Plan: Live. */
  busiest(options?: { days?: number; kind?: string; min_bouts?: number; per_page?: number; page?: number; cursor?: string }): Promise<Answer>;
  /** `GET /v1/stats/rematches`: pairs who met most often, with the wins of each. Plan: Archive. */
  rematches(options?: { fighter?: string; min_meetings?: number; per_page?: number; page?: number; cursor?: string }): Promise<Answer>;
  /** `GET /v1/stats/careers`: the longest careers, from first bout to last. Plan: Archive. */
  careers(options?: { min_bouts?: number; active?: boolean; per_page?: number; page?: number; cursor?: string }): Promise<Answer>;
  /** `GET /v1/stats/debuts`: first professional bouts by year. Plan: Archive. */
  debuts(options?: { from_year?: number; to_year?: number }): Promise<Answer>;
  /** `GET /v1/stats/titles`: title fights by year, and how they ended. Plan: Archive. */
  titles(options?: { from_year?: number; to_year?: number; women?: boolean }): Promise<Answer>;
  /** `GET /v1/stats/champions`: fighters by title fights won. Plan: Archive. */
  champions(options?: { min_wins?: number; women?: boolean; active?: boolean; per_page?: number; page?: number; cursor?: string }): Promise<Answer>;
  /** `GET /v1/stats/venues`: the places that held the most bouts. Plan: Archive. */
  venues(options?: { q?: string; from_year?: number; to_year?: number; min_bouts?: number; per_page?: number; page?: number; cursor?: string }): Promise<Answer>;
  /** `GET /v1/stats/women`: women's professional boxing by year. Plan: Archive. */
  women(options?: { from_year?: number; to_year?: number }): Promise<Answer>;
  /** `GET /v1/stats/activity`: by year, how often professionals box. Plan: Archive. */
  activity(options?: { from_year?: number; to_year?: number }): Promise<Answer>;
  /** `GET /v1/stats/ages`: how often the younger fighter won, by age gap. Plan: Archive. */
  ages(): Promise<Answer>;
  /** `GET /v1/stats/heights`: how often the taller fighter won, by height gap. Plan: Archive. */
  heights(): Promise<Answer>;
}

/** Amateur tournaments, the Olympic Games and other events outside the professional record. */
export interface Events {
  /** `GET /v1/events`: named events, newest first. Plan: Live. */
  list(options?: { kind?: string; year?: number; q?: string; women?: boolean; per_page?: number; page?: number; cursor?: string }): Promise<Answer>;
  /** `GET /v1/events/{id}`: one event: its kind, year, venue and dates. Plan: Live. */
  get(eventId: string): Promise<Answer>;
  /** `GET /v1/events/{id}/bouts`: every bout of an event, in order. Plan: Live. */
  bouts(eventId: string, options?: { per_page?: number; page?: number; cursor?: string }): Promise<Answer>;
  /** `GET /v1/olympics`: every Olympic Games with boxing, newest first. Plan: Live. */
  olympics(options?: { youth?: boolean }): Promise<Answer>;
  /** `GET /v1/olympics/{year}/medals`: the boxing medal table of one Games. Plan: Archive. */
  medals(year: number, options?: { women?: boolean }): Promise<Answer>;
  /** `GET /v1/olympics/{year}/podiums`: the medallists in each event of one Games. Plan: Archive. */
  podiums(year: number, options?: { women?: boolean }): Promise<Answer>;
}

/** Prices held for past bouts, and what they say. */
export interface Odds {
  /** `GET /v1/odds/{id}`: a bout's opening and closing prices, and the closing chance of each side. Plan: Complete. */
  get(boutId: string): Promise<Answer>;
  /** `GET /v1/upsets`: the wins the closing prices least expected. Plan: Complete. */
  upsets(options?: { year?: number; min_odds?: number; title?: boolean; women?: boolean; sort?: string; per_page?: number; page?: number; cursor?: string }): Promise<Answer>;
  /** `GET /v1/upsets/years`: by year, how often the underdog won. Plan: Complete. */
  upsetYears(): Promise<Answer>;
  /** `GET /v1/stats/favourites`: how often favourites won, by how strongly they were favoured. Plan: Complete. */
  favourites(): Promise<Answer>;
}

/** What changed. */
export interface Database {
  /** `GET /v1/changes`: everything added, corrected, removed or merged since a time, oldest first. Reaches back 30 days. Plan: Live. */
  changes(options?: { since?: string | Date; type?: string; per_page?: number; page?: number; cursor?: string }): Promise<Answer>;
}

/** Your key. */
export interface Account {
  /** `GET /v1/usage`: the plan, calls used and the limits. Not counted as a call. Plan: Free. */
  usage(): Promise<Answer>;
}

/** Every error this package throws extends this one. */
export declare class BoxingAPIError extends Error {}
/** No answer came back. */
export declare class ConnectionError extends BoxingAPIError {}
export declare class APIError extends BoxingAPIError {
  readonly status: number;
  readonly code: string;
  readonly error: Record<string, any>;
  /** A link that explains the error. */
  readonly docs: string | null;
}
export declare class AuthenticationError extends APIError {}
export declare class UpgradeRequiredError extends APIError {
  /** The plan that opens it. */
  readonly planNeeded: any;
}
export declare class NotFoundError extends APIError {}
export declare class ValidationError extends APIError {}
export declare class RateLimitError extends APIError {
  readonly retryAfter: number | null;
}
export declare class QuotaExceededError extends RateLimitError {}
export declare class ServerError extends APIError {}
