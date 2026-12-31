import { el, type Hass } from './types';

/**
 * Album art glow: while music plays, the page behind the cards picks up the colors of the cover.
 *
 * The cover is read once per song, shrunk to a few hundred pixels. The glow itself is plain
 * gradients on two layers that cross-fade, so nothing runs per frame in JavaScript.
 */
type RGB = [number, number, number];
const VIDEO = /^(movie|tvshow|video|episode|season|channel|game|app)$/;

/** The speaker to follow: the one picked on the Listening card if it's playing, else the first that is. */
export function glowSource(hass: Hass | undefined, media: { entity: string }[], selected: string) {
  for (const id of [selected, ...media.map(m => m.entity)]) {
    const e = hass?.states[id];
    // "buffering" is the gap between two songs.
    if (!e || !['playing', 'buffering'].includes(e.state) || e.attributes.device_class === 'tv' || VIDEO.test(e.attributes.media_content_type ?? '')) continue;
    // Cast speakers link the cover on the music service's own site, whose pixels a page may not read; Home Assistant's copy it may.
    const cover: string | undefined = e.attributes.entity_picture_local || e.attributes.entity_picture;
    if (cover) return { entity: id, cover };
  }
  return undefined;
}

/** Up to three clearly different colors of a cover (RGBA pixels), most prominent first. */
export function coverColors(pixels: ArrayLike<number>): RGB[] {
  const bins = Array.from({ length: 13 }, () => ({ weight: 0, sum: [0, 0, 0] }));
  for (let i = 0; i < pixels.length; i += 4) {
    if (pixels[i + 3] < 128) continue;
    const c = [pixels[i], pixels[i + 1], pixels[i + 2]];
    const max = Math.max(...c), chroma = max - Math.min(...c);
    let hue = 0;
    if (chroma) hue = max === c[0] ? (c[1] - c[2]) / chroma : max === c[1] ? 2 + (c[2] - c[0]) / chroma : 4 + (c[0] - c[1]) / chroma;
    // Twelve hues, and one bin for greys. A vivid detail counts for more than a large dull area.
    const bin = bins[chroma < 28 ? 12 : Math.round(hue * 2 + 12) % 12];
    const weight = chroma < 28 ? .04 : (chroma / 255) ** 1.5;
    bin.weight += weight;
    c.forEach((v, k) => { bin.sum[k] += v * weight; });
  }
  const ranked = bins.filter(b => b.weight).sort((a, b) => b.weight - a.weight);
  return ranked.filter(b => b.weight > ranked[0].weight * .06).slice(0, 3).map(b => b.sum.map(v => Math.round(v / b.weight)) as RGB);
}

const luminance = (c: RGB) => c.reduce((sum, v, i) => { const s = v / 255; return sum + [.2126, .7152, .0722][i] * (s <= .04045 ? s / 12.92 : ((s + .055) / 1.055) ** 2.4); }, 0);
/**
 * A bold version of a cover's color: more vivid, and brought to a brightness where it shows on the
 * page while the text straight on the page (which gets stronger too, see home.css) stays readable.
 */
export function bolden(color: RGB, dark: boolean): RGB {
  const [low, high] = dark ? [.07, .125] : [.4, .56];
  const mean = (color[0] + color[1] + color[2]) / 3;
  let c = color.map(v => Math.min(255, Math.max(0, mean + (v - mean) * 1.4))) as RGB;
  for (let i = 0; i < 60 && luminance(c) > high; i++) c = c.map(v => v * .96) as RGB;
  // Brighten the color itself as far as it goes, and only then mix in white: that keeps it from turning pale.
  for (let i = 0; i < 120 && luminance(c) < low; i++) c = (Math.max(...c) < 245 ? c.map(v => (v + .5) * 1.04) : c.map(v => v + (255 - v) * .04)) as RGB;
  return c.map(v => Math.round(Math.min(255, v))) as RGB;
}

async function readCover(src: string): Promise<RGB[]> {
  const image = new Image();
  image.crossOrigin = 'anonymous';
  image.src = src;
  await image.decode();
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 32;
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
  ctx.drawImage(image, 0, 0, 32, 32);
  return coverColors(ctx.getImageData(0, 0, 32, 32).data);
}

export class AlbumGlow {
  readonly element = el('div', 'bd-glow-layer');
  private layers = [el('div', 'album-glow'), el('div', 'album-glow')];
  private cover = '';
  private colors: RGB[] = [];
  private shown = '';
  private dark = false;
  /** `read` is replaced in tests, which have no canvas. */
  constructor(private read = readCover) { this.element.setAttribute('aria-hidden', 'true'); this.element.append(...this.layers); }

  /** Follows a cover; without one the glow fades out. */
  update(cover: string | undefined, dark: boolean) {
    this.dark = dark;
    if (!cover) { this.cover = ''; this.element.classList.remove('on'); return; }
    if (cover === this.cover) { this.paint(); return; }
    this.cover = cover;
    // The last song's colors stay until the new cover is read. One that can't be read gives no glow.
    this.read(cover).catch(() => []).then(colors => { if (this.cover === cover) { this.colors = colors; this.paint(); } });
  }

  private paint() {
    this.element.classList.toggle('on', !!this.colors.length);
    if (!this.colors.length) return;
    const [a, b = a, c = b] = this.colors.map(color => `rgb(${bolden(color, this.dark).join(' ')})`);
    const key = [a, b, c].join();
    if (key === this.shown) return;
    this.shown = key;
    const [next, last] = this.layers.reverse();
    [a, b, c].forEach((color, i) => next.style.setProperty(`--glow-${i + 1}`, color));
    next.classList.add('on');
    last.classList.remove('on');
    // The Listening card is tinted with the main color.
    this.element.dispatchEvent(new CustomEvent('glow-color', { detail: a }));
  }
}
