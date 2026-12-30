import {el, setText} from './types';

/**
 * New Year's Eve: a countdown in the header from 6 PM on December 31, the last ten seconds large
 * over the page, then fireworks behind the cards.
 *
 * Like the weather backdrop, nothing here draws per frame: each firework is a small picture that
 * the GPU scales and fades. The countdown runs its own one-second timer, only while it is needed,
 * so the rest of the page keeps its slow clock.
 */
const FROM_HOUR = 18, LARGE_FROM = 10, TITLE_MS = 12_000, SHOW_MS = 15 * 60_000, REHEARSAL_MS = 45_000;
export type Phase =
  | {kind: 'count'; year: number; left: number}
  | {kind: 'new'; year: number; title: boolean; fireworks: boolean};

/** Where the evening is, by this device's clock; undefined on every other day. */
export function newYearPhase(now: Date): Phase | undefined {
  const year = now.getFullYear();
  if (now.getMonth() === 11 && now.getDate() === 31 && now.getHours() >= FROM_HOUR)
    return {kind: 'count', year: year + 1, left: Math.ceil((new Date(year + 1, 0, 1).getTime() - now.getTime()) / 1000)};
  if (now.getMonth() === 0 && now.getDate() === 1) {
    const since = now.getTime() - new Date(year, 0, 1).getTime();
    return {kind: 'new', year, title: since < TITLE_MS, fireworks: since < SHOW_MS};
  }
  return undefined;
}
/** The gear offers a rehearsal in the days around it. */
export const canRehearse = (now: Date) => (now.getMonth() === 11 && now.getDate() >= 26) || (now.getMonth() === 0 && now.getDate() === 1);
export function countdownText(left: number) {
  const two = (v: number) => String(v).padStart(2, '0');
  const h = Math.floor(left / 3600), m = Math.floor(left / 60) % 60, s = left % 60;
  return h ? `${h}:${two(m)}:${two(s)}` : `${m}:${two(s)}`;
}

const SIZE = 480;
/** A burst: rays of sparks from the middle, brighter and larger towards the end of each ray. */
function burst(rays: number, inner: string, outer: string, streaks: boolean) {
  const mid = SIZE / 2;
  let body = `<radialGradient id="g"><stop stop-color="${inner}" stop-opacity=".55"/><stop offset="1" stop-color="${outer}" stop-opacity="0"/></radialGradient><circle cx="${mid}" cy="${mid}" r="${mid}" fill="url(#g)" opacity=".5"/>`;
  for (let i = 0; i < rays; i++) {
    const a = (i / rays) * Math.PI * 2, reach = mid * (i % 2 ? .95 : .74);
    const at = (part: number) => [mid + Math.cos(a) * reach * part, mid + Math.sin(a) * reach * part].map(v => v.toFixed(1));
    if (streaks) {
      const [x1, y1] = at(.3), [x2, y2] = at(.96);
      body += `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${outer}" stroke-width="2" stroke-linecap="round" opacity=".6"/>`;
    }
    for (const [part, r, color] of [[.45, 1.6, inner], [.68, 2.3, outer], [.86, 2.9, outer], [.97, 3.6, inner]] as const) {
      const [x, y] = at(part);
      body += `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
    }
  }
  return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${SIZE}" height="${SIZE}">${body}</svg>`)}")`;
}
const COLORS: [string, string][] = [['#fff3c9', '#ffb938'], ['#ffe0ea', '#ff5d8a'], ['#dff4ff', '#4cb8ff'], ['#e9ffe4', '#5fdc7a'], ['#f3e4ff', '#b57bff']];
const SHELLS = 8;

export class NewYear {
  /** In the header. */
  readonly countdown = el('div', 'ny-countdown');
  /** Behind the cards. */
  readonly fireworks = el('div', 'bd-fireworks');
  /** Over the page; never takes a tap. */
  readonly large = el('div', 'ny-large');
  private time = el('span', 'ny-time');
  private big = el('div', 'ny-view');
  private shown = '';
  private timer?: ReturnType<typeof setTimeout>;
  /** While rehearsing: how far this clock runs ahead, and when that ends. */
  private ahead = 0;
  private until = 0;

  /** `changed` runs at midnight and around a rehearsal, so the greeting follows. */
  constructor(private changed: () => void) {
    this.countdown.append(el('span', 'ny-label', 'New Year in'), this.time);
    this.countdown.setAttribute('role', 'timer');
    this.countdown.hidden = true;
    for (const node of [this.fireworks, this.large]) node.setAttribute('aria-hidden', 'true');
    this.large.append(this.big);
  }

  /** The last ten seconds and the start of the fireworks, now. */
  rehearse() {
    const now = new Date(), year = now.getMonth() ? now.getFullYear() + 1 : now.getFullYear();
    this.ahead = new Date(year, 0, 1).getTime() - 10_400 - now.getTime();
    this.until = now.getTime() + REHEARSAL_MS;
    this.changed();
  }

  /** Safe to call as often as the page updates. Returns the phase, for the greeting. */
  update(): Phase | undefined {
    if (this.until && Date.now() >= this.until) this.ahead = this.until = 0;
    const rehearsing = this.until > 0;
    const phase = newYearPhase(new Date(Date.now() + this.ahead));
    const counting = phase?.kind === 'count';
    this.countdown.hidden = !counting;
    if (counting) setText(this.time, countdownText(phase.left));
    this.showLarge(counting ? (phase.left <= LARGE_FROM ? [String(phase.left)] : []) : phase?.title ? ['Happy New Year', String(phase.year)] : []);
    this.showFireworks(phase?.kind === 'new' && phase.fireworks);
    clearTimeout(this.timer);
    this.timer = counting || rehearsing || (phase?.kind === 'new' && phase.title)
      ? setTimeout(() => { if (this.update()?.kind !== phase?.kind) this.changed(); }, 1005 - (Date.now() + this.ahead) % 1000)
      : undefined;
    return phase;
  }
  stop() { clearTimeout(this.timer); this.timer = undefined; }

  private showLarge(lines: string[]) {
    const key = lines.join('|');
    if (key === this.shown) return;
    this.shown = key;
    // A new node each second, so its animation starts again.
    this.big.replaceChildren(...lines.map((text, i) => el('div', lines.length === 1 ? 'ny-number' : i ? 'ny-year' : 'ny-title', text)));
  }

  private showFireworks(on: boolean) {
    if (on === this.fireworks.childElementCount > 0) return;
    if (!on) { this.fireworks.replaceChildren(); return; }
    this.fireworks.replaceChildren(...Array.from({length: SHELLS}, (_, i) => {
      const shell = el('div', 'fw-shell'), trail = el('div', 'fw-trail'), spark = el('div', 'fw-burst');
      const [inner, outer] = COLORS[i % COLORS.length];
      spark.style.backgroundImage = burst(i % 3 ? 26 : 34, inner, outer, i % 3 === 0);
      shell.style.setProperty('--fw-color', outer);
      shell.style.setProperty('--fw-time', `${(4.4 + i * .37).toFixed(2)}s`);
      shell.style.setProperty('--fw-wait', `${(i * .55).toFixed(2)}s`);
      const place = () => {
        shell.style.left = `${(((i * 3) % SHELLS + Math.random()) / SHELLS * 100).toFixed(1)}%`;
        shell.style.top = `${(8 + Math.random() * 50).toFixed(1)}%`;
        shell.style.setProperty('--fw-size', (.6 + Math.random() * .6).toFixed(2));
      };
      place();
      // Each round starts dark, so this is when it can move somewhere else.
      trail.addEventListener('animationiteration', place);
      shell.append(trail, spark);
      return shell;
    }));
  }
}
