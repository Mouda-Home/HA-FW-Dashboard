/**
 * Where the sun is and what the moon looks like, worked out from the home's coordinates (short
 * series from Meeus, "Astronomical Algorithms"). Good to about a minute and one percent of the
 * moon's disc, and needs no extra Home Assistant entity.
 */
const RAD = Math.PI / 180;
const sin = (deg: number) => Math.sin(deg * RAD), cos = (deg: number) => Math.cos(deg * RAD);
const turn = (deg: number) => ((deg % 360) + 360) % 360;
/** Days since noon on 1 January 2000. */
const days = (at: number) => at / 864e5 - 10957.5;
const MINUTE = 6e4;
/** The sun's upper edge touches the horizon here, with the air bending its light. */
const HORIZON = -0.833;

function sunLongitude(d: number) {
  const g = 357.529 + 0.98560028 * d;
  return 280.459 + 0.98564736 * d + 1.915 * sin(g) + 0.02 * sin(2 * g);
}

/** Height of the sun above the horizon, in degrees. */
export function sunAltitude(at: number, lat: number, lon: number): number {
  const d = days(at), l = sunLongitude(d), tilt = 23.439 - 0.00000036 * d;
  const rightAscension = Math.atan2(cos(tilt) * sin(l), cos(l)) / RAD;
  const declination = Math.asin(sin(tilt) * sin(l)) / RAD;
  const hour = 280.46062 + 360.98564737 * d + lon - rightAscension;
  return Math.asin(sin(lat) * sin(declination) + cos(lat) * cos(declination) * cos(hour)) / RAD;
}
export const sunIsUp = (at: number, lat: number, lon: number) => sunAltitude(at, lat, lon) > HORIZON;

/** A local calendar day. Near the poles the sun may not rise or set in it. */
export interface SunDay { start: number; end: number; rise?: number; set?: number; }
export function sunDay(when: Date, lat: number, lon: number): SunDay {
  const start = new Date(when.getFullYear(), when.getMonth(), when.getDate()).getTime();
  const end = new Date(when.getFullYear(), when.getMonth(), when.getDate() + 1).getTime();
  const day: SunDay = { start, end };
  for (let from = start, up = sunIsUp(start, lat, lon); from < end; from += 10 * MINUTE) {
    const next = sunIsUp(from + 10 * MINUTE, lat, lon);
    if (next !== up) {
      let a = from, b = from + 10 * MINUTE;
      while (b - a > 1000) { const mid = (a + b) / 2; if (sunIsUp(mid, lat, lon) === up) a = mid; else b = mid; }
      if (next) day.rise ??= b; else day.set = b;
    }
    up = next;
  }
  return day;
}

/** How far the moon is through its cycle, in degrees: 0 new, 90 first quarter, 180 full, 270 last quarter. */
export function moonAngle(at: number): number {
  const d = days(at);
  const mean = 218.316 + 13.176396 * d, m = 134.963 + 13.064993 * d, elongation = 297.85 + 12.190749 * d;
  const sun = 357.529 + 0.98560028 * d, node = 93.272 + 13.22935 * d;
  const moon = mean + 6.289 * sin(m) + 1.274 * sin(2 * elongation - m) + 0.658 * sin(2 * elongation) + 0.214 * sin(2 * m) - 0.186 * sin(sun) - 0.114 * sin(2 * node);
  return turn(moon - sunLongitude(d));
}
/** Lit part of the disc, 0 to 1. */
export const moonLit = (angle: number) => (1 - cos(angle)) / 2;
const PHASES = ['New moon', 'Waxing crescent', 'First quarter', 'Waxing gibbous', 'Full moon', 'Waning gibbous', 'Last quarter', 'Waning crescent'];
/** The four exact phases get their name for about a day, as on a calendar. */
export function moonName(angle: number): string {
  const quarter = Math.round(angle / 90);
  return Math.abs(angle - quarter * 90) <= 6.5 ? PHASES[(quarter * 2) % 8] : PHASES[Math.floor(angle / 90) * 2 + 1];
}

/** Outline of the lit part of a moon centred on `c` with radius `r`. South of the equator it is seen the other way round. */
export function moonPath(angle: number, c: number, r: number, south = false): string {
  const right = angle < 180 !== south, bulge = Math.abs(cos(angle)) * r, crescent = cos(angle) > 0;
  const n = (v: number) => v.toFixed(2);
  return `M${n(c)} ${n(c - r)}A${n(r)} ${n(r)} 0 0 ${right ? 1 : 0} ${n(c)} ${n(c + r)}A${n(bulge)} ${n(r)} 0 0 ${right === crescent ? 0 : 1} ${n(c)} ${n(c - r)}z`;
}

/** The drawn day is WIDE by TALL, with the horizon at GROUND. */
export const WIDE = 400, TALL = 72, GROUND = 50;
const HIGH = 42, LOW = 15;
/** Height of the sun's path on the drawing: an arch by day that levels off under the horizon at night. */
export function pathY(at: number, { start, end, rise, set }: SunDay, up: boolean): number {
  if (rise === undefined || set === undefined || set <= rise) return up ? GROUND - HIGH : GROUND + LOW;
  if (at >= rise && at <= set) return GROUND - HIGH * Math.sin(Math.PI * (at - rise) / (set - rise));
  const past = at < rise ? rise - at : at - set, slope = HIGH * Math.PI / (set - rise);
  return GROUND + LOW * Math.tanh(past * slope / LOW);
}
/** The path from the start of the day until `until`. */
export function sunPath(day: SunDay, until: number, up: boolean): string {
  const step = (day.end - day.start) / 96, points: string[] = [];
  const add = (at: number) => points.push(`${((at - day.start) / (day.end - day.start) * WIDE).toFixed(1)} ${pathY(at, day, up).toFixed(1)}`);
  for (let at = day.start; at < until; at += step) add(at);
  add(until);
  return `M${points.join('L')}`;
}
