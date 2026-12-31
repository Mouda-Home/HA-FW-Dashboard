import { afterAll, afterEach, describe, expect, test } from 'bun:test';
import { GlobalRegistrator } from '@happy-dom/global-registrator';
GlobalRegistrator.register({ url: 'http://localhost/' });
afterAll(() => GlobalRegistrator.unregister());
afterEach(() => document.body.replaceChildren());
const { FlatwhiteTvCard } = await import('../src/tv');
const { tvShape } = await import('../src/tv-model');
if (!customElements.get('test-samsung-tv')) customElements.define('test-samsung-tv', FlatwhiteTvCard);

const SAMSUNG = 24381, TURN_ON = 128;
function mount(state = 'on', features = SAMSUNG, callService: any = async () => {}) {
  const calls: any[] = [];
  const hass = (s: string) => ({
    states: { 'media_player.tv': { entity_id: 'media_player.tv', state: s, attributes: { supported_features: features, source_list: ['TV', 'HDMI'], is_volume_muted: false } } },
    connection: { connected: true },
    callService: (d: string, s2: string, x: any) => { calls.push([d, s2, x]); return callService(d, s2, x); },
  }) as any;
  const card = document.createElement('test-samsung-tv') as any;
  card.setConfig({ entity: 'media_player.tv', remote: 'remote.tv', apps: [{ name: 'YouTube', id: '111299001912' }] });
  document.body.append(card);
  card.hass = hass(state);
  const $ = (q: string) => card.shadowRoot.querySelector(q) as any;
  return { card, calls, $, set: (s: string) => { card.hass = hass(s); } };
}
const tick = () => new Promise((r) => setTimeout(r));

describe('Samsung TV controls', () => {
  test('remote keys go to the remote entity', () => {
    const { $, calls } = mount();
    $('[data-key=KEY_UP]').click();
    expect(calls).toEqual([['remote', 'send_command', { entity_id: 'remote.tv', command: 'KEY_UP' }]]);
  });
  test('quick taps all count while the TV is still answering the first', () => {
    const { $, calls } = mount('on', SAMSUNG, () => new Promise(() => {}));
    const up = $('.volume-steps button:last-child');
    up.click(); up.click(); up.click();
    expect(calls.map((c) => c[1])).toEqual(['volume_up', 'volume_up', 'volume_up']);
  });
  test('apps open by id', () => {
    const { $, calls } = mount();
    $('.app').click();
    expect(calls).toEqual([['media_player', 'play_media', { entity_id: 'media_player.tv', media_content_type: 'app', media_content_id: '111299001912' }]]);
  });
  test('keys are off while the TV is off, and power needs a way to turn it on', () => {
    const { $ } = mount('off');
    expect($('[data-key=KEY_HOME]').disabled).toBe(true);
    expect($('.power').disabled).toBe(true);
    expect(mount('off', SAMSUNG | TURN_ON).$('.power').disabled).toBe(false);
  });
  test('turning on holds the power button until the TV reports it is on', async () => {
    const { $, calls, set } = mount('off', SAMSUNG | TURN_ON);
    $('.power').click();
    await tick();
    expect($('.status').textContent).toBe('Turning on…');
    $('.power').click();
    expect(calls.map((c) => c[1])).toEqual(['turn_on']);
    set('on');
    expect($('.status').textContent).toBe('On');
    expect($('.power').disabled).toBe(false);
  });
  test('a refused turn-on frees the button and says so', async () => {
    const { $ } = mount('off', SAMSUNG | TURN_ON, async () => { throw new Error('no'); });
    $('.power').click();
    await tick();
    expect($('.power').disabled).toBe(false);
    expect($('.error').textContent).toBe("The TV didn't respond: no");
  });
  test('inputs send their key and take the place of the source menu', () => {
    const { card, $, calls } = mount();
    expect($('.source').hidden).toBe(false);
    $('[data-key=KEY_SOURCE]').click();
    card.setConfig({ entity: 'media_player.tv', remote: 'remote.tv', inputs: [{ name: 'HDMI 1', key: 'KEY_HDMI1' }] });
    $('.inputs button').click();
    expect(calls.map((c) => c[2].command)).toEqual(['KEY_SOURCE', 'KEY_HDMI1']);
    expect($('.source').hidden).toBe(true);
  });
  test('without a remote entity there is no pad', () => {
    const { card, $ } = mount();
    const plain = document.createElement('test-samsung-tv') as any;
    plain.setConfig({ entity: 'media_player.tv' });
    plain.hass = card.hass;
    expect($('.pad').hidden).toBe(false);
    expect(plain.shadowRoot.querySelector('.pad').hidden).toBe(true);
  });
});

describe('TV in 3D', () => {
  const states = (state: string) => ({ 'media_player.x': { entity_id: 'media_player.x', state, attributes: {} } });
  const hass = (state = 'on', model?: string): any => ({ states: states(state), connected: true, connection: { connected: true }, entities: { 'media_player.x': { device_id: 'd' } }, devices: { d: { model } } });
  function modelCard(config: Record<string, unknown>) {
    const card: any = new FlatwhiteTvCard();
    card.setConfig({ entity: 'media_player.x', ...config });
    const seen: any[] = [];
    if (card.model) card.model.update = (s: unknown) => seen.push(s);
    return { card, seen, root: card.shadowRoot as ShadowRoot };
  }

  test('size and kind come from the model number, else the entity id', () => {
    expect(tvShape(hass('on', 'QN55S84FAFXZA'), 'media_player.x')).toEqual({ kind: 'oled', size: 55 });
    expect(tvShape(hass('on', 'UN43CU7000FXZA'), 'media_player.x')).toEqual({ kind: 'led', size: 43 });
    expect(tvShape(undefined, 'media_player.55_oled_qn55s84fafxza')).toEqual({ kind: 'oled', size: 55 });
    expect(tvShape(undefined, 'media_player.office_tv_un43cu7000fxza')).toEqual({ kind: 'led', size: 43 });
    expect(tvShape(hass('on', 'QN65QN90FAFXZA'), 'media_player.x')).toEqual({ kind: 'led', size: 65 });
    expect(tvShape(hass(), 'media_player.x', { size: 50, type: 'led' })).toEqual({ kind: 'led', size: 50 });
  });
  test('it is lit only while the TV is on', () => {
    const { card, seen } = modelCard({ model: {} });
    for (const state of ['on', 'off', 'unavailable', 'standby', 'playing']) card.hass = hass(state);
    expect(seen.map((s) => s.on)).toEqual([true, false, false, false, true]);
  });
  test('it takes the place of the photo, and only when asked for', () => {
    const on = modelCard({ model: {} }).root;
    expect(on.querySelector('.tv-model')).not.toBeNull();
    expect(on.querySelector('.frame')).toBeNull();
    const off = modelCard({ model: false }).root;
    expect(off.querySelector('.tv-model')).toBeNull();
    expect(off.querySelector('.frame')).not.toBeNull();
  });
});
