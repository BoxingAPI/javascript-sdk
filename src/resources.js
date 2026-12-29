import { Resource } from './resource.js';

/** Results as they land. */
export class Results extends Resource {
  /**
   * `GET /v1/results/yesterday`: every bout decided yesterday, in UTC, professional first. Plan: Free.
   * @param {string} [options.kind]
   * @param {number} [options.per_page]
   * @param {number} [options.page]
   * @param {string} [options.cursor]
   */
  yesterday(options = {}) {
    return this._get('/v1/results/yesterday', options);
  }

  /**
   * `GET /v1/results/today`: every bout decided so far today, in UTC. Plan: Free.
   * @param {string} [options.kind]
   * @param {number} [options.per_page]
   * @param {number} [options.page]
   * @param {string} [options.cursor]
   */
  today(options = {}) {
    return this._get('/v1/results/today', options);
  }

  /**
   * `GET /v1/results/completeness`: day by day, how many results are in and how soon they landed. Not counted as a call. Plan: Free.
   * @param {number} [options.days]
   */
  completeness(options = {}) {
    return this._get('/v1/results/completeness', options);
  }
}

/** Bouts: results, title fights and judges' cards. */
export class Bouts extends Resource {
  /**
   * `GET /v1/bouts`: bouts, newest first, by day, dates, kind, fighter, method or promoter. The plan sets how far back it reads. Plan: Free.
   * @param {string | Date} [options.date]
   * @param {string | Date} [options.from]
   * @param {string | Date} [options.to]
   * @param {string} [options.kind]
   * @param {string} [options.fighter]
   * @param {boolean} [options.women]
   * @param {string} [options.method]
   * @param {boolean} [options.disputed]
   * @param {string} [options.promoter]
   * @param {string} [options.division]
   * @param {string} [options.title_body]
   * @param {string} [options.title_level]
   * @param {number} [options.per_page]
   * @param {number} [options.page]
   * @param {string} [options.cursor]
   */
  list(options = {}) {
    return this._get('/v1/bouts', options);
  }

  /**
   * `GET /v1/bouts/{id}`: one bout in full: both records going in, method, round, venue, referee and cards. Plan: Free.
   */
  get(boutId) {
    return this._get('/v1/bouts/{id}', { id: boutId });
  }

  /**
   * `GET /v1/bouts/{id}/cards`: each judge's card for a bout, with the judge named and the total in `meta`. Plan: Live.
   */
  cards(boutId) {
    return this._get('/v1/bouts/{id}/cards', { id: boutId });
  }

  /**
   * `GET /v1/title-fights`: professional bouts with a title at stake, newest first. `q` matches the title, such as `wbc heavyweight`. Plan: Live.
   * @param {string} [options.q]
   * @param {string | Date} [options.from]
   * @param {string | Date} [options.to]
   * @param {string} [options.fighter]
   * @param {boolean} [options.women]
   * @param {string} [options.division]
   * @param {string} [options.title_body]
   * @param {string} [options.title_level]
   * @param {string} [options.sort]
   * @param {number} [options.per_page]
   * @param {number} [options.page]
   * @param {string} [options.cursor]
   */
  titleFights(options = {}) {
    return this._get('/v1/title-fights', options);
  }
}

/** Fights to come. */
export class Fights extends Resource {
  /**
   * `GET /v1/fights/upcoming`: scheduled fights, soonest first, with both records. Prices need the Live plan. Plan: Free.
   * @param {number} [options.days]
   * @param {number} [options.per_page]
   * @param {number} [options.page]
   * @param {string} [options.cursor]
   */
  upcoming(options = {}) {
    return this._get('/v1/fights/upcoming', options);
  }

  /**
   * `GET /v1/fights/{id}`: one fight before and after it is boxed: its status, and the id of its result. Plan: Free.
   */
  get(fightId) {
    return this._get('/v1/fights/{id}', { id: fightId });
  }
}

/** Fight cards as whole events. */
export class Cards extends Resource {
  /**
   * `GET /v1/cards`: professional cards from today on, or between two days: hall, town, promoter and headliners. Plan: Free.
   * @param {string | Date} [options.from]
   * @param {string | Date} [options.to]
   * @param {string} [options.country]
   * @param {string} [options.venue]
   * @param {string} [options.promoter]
   * @param {string} [options.fighter]
   * @param {number} [options.per_page]
   * @param {number} [options.page]
   * @param {string} [options.cursor]
   */
  list(options = {}) {
    return this._get('/v1/cards', options);
  }

  /**
   * `GET /v1/cards/{id}`: one card with every bout on it, the main event first. Plan: Free.
   */
  get(cardId) {
    return this._get('/v1/cards/{id}', { id: cardId });
  }
}

/** Fighters: records, bouts, rankings and head to head. */
export class Fighters extends Resource {
  /**
   * `GET /v1/fighters`: fighters by name in any spelling, country, division, stance or year of birth. Plan: Live.
   * @param {string} [options.q]
   * @param {string} [options.country]
   * @param {string} [options.division]
   * @param {string} [options.sex]
   * @param {string} [options.stance]
   * @param {number} [options.born_year]
   * @param {boolean} [options.active]
   * @param {number} [options.per_page]
   * @param {number} [options.page]
   * @param {string} [options.cursor]
   */
  list(options = {}) {
    return this._get('/v1/fighters', options);
  }

  /**
   * `GET /v1/fighters/{id}`: one fighter: profile, division, professional record, wins inside the distance, titles and rating. Plan: Live.
   */
  get(fighterId) {
    return this._get('/v1/fighters/{id}', { id: fighterId });
  }

  /**
   * `GET /v1/fighters/{id}/bouts`: every bout of a fighter, newest first. Plan: Live.
   * @param {string} [options.kind]
   * @param {number} [options.per_page]
   * @param {number} [options.page]
   * @param {string} [options.cursor]
   */
  bouts(fighterId, options = {}) {
    return this._get('/v1/fighters/{id}/bouts', { id: fighterId, ...options });
  }

  /**
   * `GET /v1/fighters/{id}/next`: a fighter's fights to come, soonest first. Plan: Live.
   */
  next(fighterId) {
    return this._get('/v1/fighters/{id}/next', { id: fighterId });
  }

  /**
   * `GET /v1/fighters/{id}/rankings`: every current list a fighter is champion of or ranked in. Plan: Live.
   */
  rankings(fighterId) {
    return this._get('/v1/fighters/{id}/rankings', { id: fighterId });
  }

  /**
   * `GET /v1/fighters/{id}/rankings/history`: every monthly list a fighter was on, oldest first, with the rank and the change. `meta` holds the first month and best rank with each body. Plan: Archive.
   * @param {string} [options.body]
   * @param {string} [options.division]
   * @param {string | Date} [options.from]
   * @param {string | Date} [options.to]
   * @param {number} [options.per_page]
   * @param {number} [options.page]
   * @param {string} [options.cursor]
   */
  rankingHistory(fighterId, options = {}) {
    return this._get('/v1/fighters/{id}/rankings/history', { id: fighterId, ...options });
  }

  /**
   * `GET /v1/fighters/{id}/titles`: every title reign of a fighter: when it was won, the defences, and when and how it ended. `current: true` gives those held now. Plan: Live.
   * @param {string} [options.body]
   * @param {string} [options.division]
   * @param {string} [options.level]
   * @param {boolean} [options.current]
   * @param {number} [options.per_page]
   * @param {number} [options.page]
   * @param {string} [options.cursor]
   */
  titles(fighterId, options = {}) {
    return this._get('/v1/fighters/{id}/titles', { id: fighterId, ...options });
  }

  /**
   * `GET /v1/fighters/{id}/ratings`: a fighter's rating month by month since 1960, with the rank held. Plan: Archive.
   * @param {string} [options.interval]
   * @param {number} [options.per_page]
   * @param {number} [options.page]
   * @param {string} [options.cursor]
   */
  ratings(fighterId, options = {}) {
    return this._get('/v1/fighters/{id}/ratings', { id: fighterId, ...options });
  }

  /**
   * `GET /v1/fighters/{id}/vs/{other}`: every meeting of two fighters, with the wins of each. Plan: Archive.
   */
  headToHead(fighterId, opponentId) {
    return this._get('/v1/fighters/{id}/vs/{other}', { id: fighterId, other: opponentId });
  }
}

/** Ranking lists. */
export class Rankings extends Resource {
  /**
   * `GET /v1/rankings`: the latest lists of the WBC, WBA, IBF, WBO and others, with champions. `month` needs the Archive plan. Plan: Free.
   * @param {string} [options.body]
   * @param {string} [options.division]
   * @param {boolean} [options.women]
   * @param {string} [options.month]
   * @param {number} [options.per_page]
   * @param {number} [options.page]
   * @param {string} [options.cursor]
   */
  list(options = {}) {
    return this._get('/v1/rankings', options);
  }

  /**
   * `GET /v1/rankings/divisions`: every list held, with its latest month and how far back it goes. Plan: Free.
   */
  divisions() {
    return this._get('/v1/rankings/divisions');
  }

  /**
   * `GET /v1/titles/reigns`: a title's champions in order, with the dates and defences of each reign. Plan: Live.
   * @param {string} [options.body]
   * @param {string} [options.division]
   * @param {boolean} [options.women]
   * @param {string} [options.level]
   * @param {string | Date} [options.from]
   * @param {string | Date} [options.to]
   * @param {number} [options.per_page]
   * @param {number} [options.page]
   * @param {string} [options.cursor]
   */
  reigns(options = {}) {
    return this._get('/v1/titles/reigns', options);
  }

  /**
   * `GET /v1/stats/movers`: who rose most in the API's own ratings this month, or fell most with `falling: true`. Plan: Live.
   * @param {boolean} [options.falling]
   * @param {boolean} [options.women]
   * @param {number} [options.per_page]
   * @param {number} [options.page]
   * @param {string} [options.cursor]
   */
  movers(options = {}) {
    return this._get('/v1/stats/movers', options);
  }
}

/** Judges and their cards. */
export class Judges extends Resource {
  /**
   * `GET /v1/judges`: judges by cards held, with how often a card went against the winner. Plan: Archive.
   * @param {string} [options.q]
   * @param {boolean} [options.active]
   * @param {number} [options.min_cards]
   * @param {number} [options.per_page]
   * @param {number} [options.page]
   * @param {string} [options.cursor]
   */
  list(options = {}) {
    return this._get('/v1/judges', options);
  }

  /**
   * `GET /v1/judges/{id}`: one judge's record. Plan: Archive.
   */
  get(judgeId) {
    return this._get('/v1/judges/{id}', { id: judgeId });
  }

  /**
   * `GET /v1/judges/{id}/cards`: every card a judge turned in, newest first. Plan: Archive.
   * @param {number} [options.per_page]
   * @param {number} [options.page]
   * @param {string} [options.cursor]
   */
  cards(judgeId, options = {}) {
    return this._get('/v1/judges/{id}/cards', { id: judgeId, ...options });
  }

  /**
   * `GET /v1/stats/judges/agreement`: by year, how often three judges scored for the same side. Plan: Archive.
   * @param {number} [options.from_year]
   * @param {number} [options.to_year]
   */
  agreement(options = {}) {
    return this._get('/v1/stats/judges/agreement', options);
  }

  /**
   * `GET /v1/stats/judges/margins`: cards by the points between the two sides. Plan: Archive.
   * @param {number} [options.from_year]
   * @param {number} [options.to_year]
   */
  margins(options = {}) {
    return this._get('/v1/stats/judges/margins', options);
  }
}

/** Referees. */
export class Referees extends Resource {
  /**
   * `GET /v1/referees`: referees by professional bouts handled, with the share stopped. Plan: Archive.
   * @param {string} [options.q]
   * @param {number} [options.min_bouts]
   * @param {number} [options.per_page]
   * @param {number} [options.page]
   * @param {string} [options.cursor]
   */
  list(options = {}) {
    return this._get('/v1/referees', options);
  }

  /**
   * `GET /v1/referees/{id}`: one referee's record. Plan: Archive.
   */
  get(refereeId) {
    return this._get('/v1/referees/{id}', { id: refereeId });
  }

  /**
   * `GET /v1/referees/{id}/bouts`: every professional bout a referee handled, newest first. Plan: Archive.
   * @param {number} [options.per_page]
   * @param {number} [options.page]
   * @param {string} [options.cursor]
   */
  bouts(refereeId, options = {}) {
    return this._get('/v1/referees/{id}/bouts', { id: refereeId, ...options });
  }
}

/** Questions asked of the whole archive. */
export class Stats extends Resource {
  /**
   * `GET /v1/stats/methods`: by year, how fights end: knockouts, stoppages, decisions and draws. Plan: Archive.
   * @param {string} [options.kind]
   * @param {number} [options.from_year]
   * @param {number} [options.to_year]
   * @param {boolean} [options.women]
   */
  methods(options = {}) {
    return this._get('/v1/stats/methods', options);
  }

  /**
   * `GET /v1/stats/rounds`: the round stoppages come in, with each round's share. Plan: Archive.
   * @param {number} [options.from_year]
   * @param {number} [options.to_year]
   * @param {number} [options.scheduled]
   * @param {boolean} [options.title]
   * @param {boolean} [options.women]
   */
  rounds(options = {}) {
    return this._get('/v1/stats/rounds', options);
  }

  /**
   * `GET /v1/stats/kinds`: bouts by year and kind, with women's bouts apart. Plan: Archive.
   * @param {string} [options.kind]
   * @param {number} [options.from_year]
   * @param {number} [options.to_year]
   */
  kinds(options = {}) {
    return this._get('/v1/stats/kinds', options);
  }

  /**
   * `GET /v1/stats/countries`: fighters and combined record by country. Plan: Archive.
   * @param {string} [options.q]
   * @param {number} [options.min_fighters]
   * @param {string} [options.sort]
   * @param {number} [options.per_page]
   * @param {number} [options.page]
   * @param {string} [options.cursor]
   */
  countries(options = {}) {
    return this._get('/v1/stats/countries', options);
  }

  /**
   * `GET /v1/stats/unbeaten`: professionals with no loss, the most wins first. Plan: Live.
   * @param {number} [options.min_wins]
   * @param {boolean} [options.active]
   * @param {boolean} [options.women]
   * @param {number} [options.per_page]
   * @param {number} [options.page]
   * @param {string} [options.cursor]
   */
  unbeaten(options = {}) {
    return this._get('/v1/stats/unbeaten', options);
  }

  /**
   * `GET /v1/stats/streaks`: the longest current winning runs, or losing runs with `losing: true`. Plan: Live.
   * @param {number} [options.min]
   * @param {boolean} [options.losing]
   * @param {boolean} [options.active]
   * @param {boolean} [options.women]
   * @param {number} [options.per_page]
   * @param {number} [options.page]
   * @param {string} [options.cursor]
   */
  streaks(options = {}) {
    return this._get('/v1/stats/streaks', options);
  }

  /**
   * `GET /v1/stats/finishers`: professionals by the share of wins that came inside the distance. Plan: Live.
   * @param {number} [options.min_wins]
   * @param {boolean} [options.active]
   * @param {boolean} [options.women]
   * @param {string} [options.sort]
   * @param {number} [options.per_page]
   * @param {number} [options.page]
   * @param {string} [options.cursor]
   */
  finishers(options = {}) {
    return this._get('/v1/stats/finishers', options);
  }

  /**
   * `GET /v1/stats/busiest`: who has boxed most in the last year, or the last `days`. Plan: Live.
   * @param {number} [options.days]
   * @param {string} [options.kind]
   * @param {number} [options.min_bouts]
   * @param {number} [options.per_page]
   * @param {number} [options.page]
   * @param {string} [options.cursor]
   */
  busiest(options = {}) {
    return this._get('/v1/stats/busiest', options);
  }

  /**
   * `GET /v1/stats/rematches`: pairs who met most often, with the wins of each. Plan: Archive.
   * @param {string} [options.fighter]
   * @param {number} [options.min_meetings]
   * @param {number} [options.per_page]
   * @param {number} [options.page]
   * @param {string} [options.cursor]
   */
  rematches(options = {}) {
    return this._get('/v1/stats/rematches', options);
  }

  /**
   * `GET /v1/stats/careers`: the longest careers, from first bout to last. Plan: Archive.
   * @param {number} [options.min_bouts]
   * @param {boolean} [options.active]
   * @param {number} [options.per_page]
   * @param {number} [options.page]
   * @param {string} [options.cursor]
   */
  careers(options = {}) {
    return this._get('/v1/stats/careers', options);
  }

  /**
   * `GET /v1/stats/debuts`: first professional bouts by year. Plan: Archive.
   * @param {number} [options.from_year]
   * @param {number} [options.to_year]
   */
  debuts(options = {}) {
    return this._get('/v1/stats/debuts', options);
  }

  /**
   * `GET /v1/stats/titles`: title fights by year, and how they ended. Plan: Archive.
   * @param {number} [options.from_year]
   * @param {number} [options.to_year]
   * @param {boolean} [options.women]
   */
  titles(options = {}) {
    return this._get('/v1/stats/titles', options);
  }

  /**
   * `GET /v1/stats/champions`: fighters by title fights won. Plan: Archive.
   * @param {number} [options.min_wins]
   * @param {boolean} [options.women]
   * @param {boolean} [options.active]
   * @param {number} [options.per_page]
   * @param {number} [options.page]
   * @param {string} [options.cursor]
   */
  champions(options = {}) {
    return this._get('/v1/stats/champions', options);
  }

  /**
   * `GET /v1/stats/venues`: the places that held the most bouts. Plan: Archive.
   * @param {string} [options.q]
   * @param {number} [options.from_year]
   * @param {number} [options.to_year]
   * @param {number} [options.min_bouts]
   * @param {number} [options.per_page]
   * @param {number} [options.page]
   * @param {string} [options.cursor]
   */
  venues(options = {}) {
    return this._get('/v1/stats/venues', options);
  }

  /**
   * `GET /v1/stats/women`: women's professional boxing by year. Plan: Archive.
   * @param {number} [options.from_year]
   * @param {number} [options.to_year]
   */
  women(options = {}) {
    return this._get('/v1/stats/women', options);
  }

  /**
   * `GET /v1/stats/activity`: by year, how often professionals box. Plan: Archive.
   * @param {number} [options.from_year]
   * @param {number} [options.to_year]
   */
  activity(options = {}) {
    return this._get('/v1/stats/activity', options);
  }

  /**
   * `GET /v1/stats/ages`: how often the younger fighter won, by age gap. Plan: Archive.
   */
  ages() {
    return this._get('/v1/stats/ages');
  }

  /**
   * `GET /v1/stats/heights`: how often the taller fighter won, by height gap. Plan: Archive.
   */
  heights() {
    return this._get('/v1/stats/heights');
  }
}

/** Amateur tournaments, the Olympic Games and other events outside the professional record. */
export class Events extends Resource {
  /**
   * `GET /v1/events`: named events, newest first. Plan: Live.
   * @param {string} [options.kind]
   * @param {number} [options.year]
   * @param {string} [options.q]
   * @param {boolean} [options.women]
   * @param {number} [options.per_page]
   * @param {number} [options.page]
   * @param {string} [options.cursor]
   */
  list(options = {}) {
    return this._get('/v1/events', options);
  }

  /**
   * `GET /v1/events/{id}`: one event: its kind, year, venue and dates. Plan: Live.
   */
  get(eventId) {
    return this._get('/v1/events/{id}', { id: eventId });
  }

  /**
   * `GET /v1/events/{id}/bouts`: every bout of an event, in order. Plan: Live.
   * @param {number} [options.per_page]
   * @param {number} [options.page]
   * @param {string} [options.cursor]
   */
  bouts(eventId, options = {}) {
    return this._get('/v1/events/{id}/bouts', { id: eventId, ...options });
  }

  /**
   * `GET /v1/olympics`: every Olympic Games with boxing, newest first. Plan: Live.
   * @param {boolean} [options.youth]
   */
  olympics(options = {}) {
    return this._get('/v1/olympics', options);
  }

  /**
   * `GET /v1/olympics/{year}/medals`: the boxing medal table of one Games. Plan: Archive.
   * @param {boolean} [options.women]
   */
  medals(year, options = {}) {
    return this._get('/v1/olympics/{year}/medals', { year, ...options });
  }

  /**
   * `GET /v1/olympics/{year}/podiums`: the medallists in each event of one Games. Plan: Archive.
   * @param {boolean} [options.women]
   */
  podiums(year, options = {}) {
    return this._get('/v1/olympics/{year}/podiums', { year, ...options });
  }
}

/** Prices held for past bouts, and what they say. */
export class Odds extends Resource {
  /**
   * `GET /v1/odds/{id}`: a bout's opening and closing prices, and the closing chance of each side. Plan: Complete.
   */
  get(boutId) {
    return this._get('/v1/odds/{id}', { id: boutId });
  }

  /**
   * `GET /v1/upsets`: the wins the closing prices least expected. Plan: Complete.
   * @param {number} [options.year]
   * @param {number} [options.min_odds]
   * @param {boolean} [options.title]
   * @param {boolean} [options.women]
   * @param {string} [options.sort]
   * @param {number} [options.per_page]
   * @param {number} [options.page]
   * @param {string} [options.cursor]
   */
  upsets(options = {}) {
    return this._get('/v1/upsets', options);
  }

  /**
   * `GET /v1/upsets/years`: by year, how often the underdog won. Plan: Complete.
   */
  upsetYears() {
    return this._get('/v1/upsets/years');
  }

  /**
   * `GET /v1/stats/favourites`: how often favourites won, by how strongly they were favoured. Plan: Complete.
   */
  favourites() {
    return this._get('/v1/stats/favourites');
  }
}

/** What changed. */
export class Database extends Resource {
  /**
   * `GET /v1/changes`: everything added, corrected, removed or merged since a time, oldest first. Reaches back 30 days. Plan: Live.
   * @param {string | Date} [options.since]
   * @param {string} [options.type]
   * @param {number} [options.per_page]
   * @param {number} [options.page]
   * @param {string} [options.cursor]
   */
  changes(options = {}) {
    return this._get('/v1/changes', options);
  }
}

/** Your key. */
export class Account extends Resource {
  /**
   * `GET /v1/usage`: the plan, calls used and the limits. Not counted as a call. Plan: Free.
   */
  usage() {
    return this._get('/v1/usage');
  }
}
