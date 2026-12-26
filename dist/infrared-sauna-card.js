/*! infrared-sauna-card 0.1.1 | MIT License | https://github.com/piotr-romanowski/ha-infrared-sauna-card */
{
const VERSION = '0.1.1';
const TEXT = {
  en: {
    unavailable: 'Unavailable', offline: 'no connection', ready: 'Ready', heating: 'Heating up', ending: 'Session is ending', cabinOn: 'Cabin on', off: 'Off',
    reached: 'target reached', heatingTo: 'heating to {t}', inCabin: 'in the cabin', tileHeating: 'Heating to {t}', tileCabin: 'Cabin on, not heating', left: '{m} min left',
    cabin: 'Cabin', heat: 'Heating', on_: 'on', off_: 'off', time: 'Time', timeLeft: 'Time left in minutes', timeSet: 'Time in minutes', temperature: 'Temperature', until: 'ends at {t}',
    hold: 'Hold to start the session', holding: 'Keep holding…', starting: 'Starting…', startSauna: 'Starting the sauna', startCabin: 'Turning on the cabin', end: 'End session',
    lamp: 'Ceiling light', lampStart: 'Ceiling light at start', color: 'Light color', colorStart: 'Light color at start', colorOff: 'Turn off the color light',
    errCall: 'The sauna did not accept the command. Check that it has power and try again.', errConfirm: 'The sauna is running, but it did not confirm the time or temperature. Check the sliders.', errOffline: 'Home Assistant cannot reach the sauna. Check its power and Wi-Fi.',
    short: 'Short', regular: 'Regular', long: 'Long',
    colors: { white: 'White', purple: 'Purple', blue: 'Blue', cyan: 'Cyan', green: 'Green', yellow: 'Yellow', red: 'Red', rainbow: 'Rainbow', orange: 'Orange', magenta: 'Magenta', off: 'Off' },
    form: { layout: 'Layout', full: 'Full card', tile: 'Tile', entity: 'Heater (thermostat)', power_entity: 'Cabin power', timer_entity: 'Session timer', light_entity: 'Ceiling light', color_light_entity: 'Color light', name: 'Name', navigation_path: 'Tile opens', rainbow_effect: 'Rainbow effect', sessions: 'Sessions', minutes: 'Minutes', temperature: 'Temperature' },
    help: { power_entity: 'Leave empty if the sauna has no separate cabin switch.', timer_entity: 'A number that shows the remaining minutes and can be changed.', navigation_path: 'Used by the tile layout. Empty: opens the entity details.', rainbow_effect: 'Name of the light effect that cycles through colors. Usually found automatically.', sessions: 'Leave empty to use the default sessions.' },
  },
  pl: {
    unavailable: 'Niedostępna', offline: 'brak połączenia', ready: 'Gotowa', heating: 'Nagrzewa się', ending: 'Sesja się kończy', cabinOn: 'Kabina włączona', off: 'Wyłączona',
    reached: 'temperatura osiągnięta', heatingTo: 'nagrzewa do {t}', inCabin: 'w kabinie', tileHeating: 'Nagrzewa do {t}', tileCabin: 'Kabina włączona, bez grzania', left: 'zostało {m} min',
    cabin: 'Kabina', heat: 'Grzanie', on_: 'wł.', off_: 'wył.', time: 'Czas', timeLeft: 'Pozostały czas w minutach', timeSet: 'Czas w minutach', temperature: 'Temperatura', until: 'koniec o {t}',
    hold: 'Przytrzymaj, aby rozpocząć sesję', holding: 'Trzymaj…', starting: 'Uruchamiam…', startSauna: 'Uruchamiam saunę', startCabin: 'Włączam kabinę', end: 'Zakończ sesję',
    lamp: 'Światło górne', lampStart: 'Światło górne na start', color: 'Kolor światła', colorStart: 'Kolor światła na start', colorOff: 'Wyłącz światło kolorowe',
    errCall: 'Sauna nie przyjęła polecenia. Sprawdź, czy jest zasilana, i spróbuj ponownie.', errConfirm: 'Sauna działa, ale nie potwierdziła czasu lub temperatury. Sprawdź suwaki.', errOffline: 'Home Assistant nie widzi sauny. Sprawdź jej zasilanie i Wi-Fi.',
    short: 'Krótka', regular: 'Zwykła', long: 'Długa',
    colors: { white: 'Biały', purple: 'Fioletowy', blue: 'Niebieski', cyan: 'Turkusowy', green: 'Zielony', yellow: 'Żółty', red: 'Czerwony', rainbow: 'Tęcza', orange: 'Pomarańczowy', magenta: 'Magenta', off: 'Wyłączony' },
    form: { layout: 'Układ', full: 'Pełna karta', tile: 'Kafelek', entity: 'Grzanie (termostat)', power_entity: 'Zasilanie kabiny', timer_entity: 'Czas sesji', light_entity: 'Światło górne', color_light_entity: 'Światło kolorowe', name: 'Nazwa', navigation_path: 'Kafelek otwiera', rainbow_effect: 'Efekt tęczy', sessions: 'Sesje', minutes: 'Minuty', temperature: 'Temperatura' },
    help: { power_entity: 'Zostaw puste, jeśli sauna nie ma osobnego włącznika kabiny.', timer_entity: 'Liczba, która pokazuje pozostałe minuty i którą można zmienić.', navigation_path: 'Dla układu „Kafelek”. Puste: otwiera szczegóły encji.', rainbow_effect: 'Nazwa efektu światła, który zmienia kolory. Zwykle karta znajduje go sama.', sessions: 'Zostaw puste, aby użyć sesji domyślnych.' },
  },
};
const langOf = h => h?.locale?.language || h?.language || 'en';
const textOf = h => TEXT[langOf(h).split('-')[0]] || TEXT.en;
const appHass = () => document.querySelector('home-assistant')?.hass;
const ENTITIES = { climate: 'entity', power: 'power_entity', timer: 'timer_entity', lamp: 'light_entity', led: 'color_light_entity' };
// id, [hue, saturation] sent to the light, color drawn on the card
const COLORS = [['white', [0, 0], '#ffe9c4'], ['purple', [271, 81], '#8a3ffc'], ['blue', [240, 100], '#2f5bff'], ['cyan', [180, 100], '#19cfe2'], ['green', [120, 100], '#27b84a'], ['yellow', [60, 100], '#ffd21f'], ['red', [0, 100], '#f32a2a'], ['rainbow'], ['orange', [39, 100], '#ff8a1f'], ['magenta', [300, 100], '#f32fae'], ['off']];
const RAINBOW = COLORS.filter(c => c[1]?.[1]).map(c => c[2]);
const RAINBOW_NAME = /scroll|rainbow|colou?r ?(loop|cycle)/i;
const colorAt = ([hue, sat]) => sat < 20 ? 'white' : COLORS.filter(c => c[1]?.[1]).map(c => { const d = Math.abs(c[1][0] - hue) % 360; return [Math.min(d, 360 - d), c[0]]; }).sort((a, b) => a[0] - b[0])[0][1];
const hasColor = l => (l?.attributes.supported_color_modes || []).some(m => ['hs', 'rgb', 'rgbw', 'rgbww', 'xy'].includes(m));
const bad = s => !s || ['unavailable', 'unknown'].includes(s.state);
const BARS = 9;
const GAP = 800; // ms between commands
const WAKE = 4500; // ms after the start in which a sauna may ignore settings and set its own lights
const SETTLE = 5600; // ms after which integrations stop showing what was sent and show what the sauna accepted
const sleep = ms => new Promise(r => setTimeout(r, ms));
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const heater = x => `<rect x="${x}" y="82" width="62" height="136" rx="5" fill="#2a1710" stroke="#6b3a20" stroke-width="3"/>` + Array.from({ length: BARS }, (_, i) => `<rect class="el" data-i="${i}" x="${x + 9}" y="${202 - i * 14}" width="44" height="7" rx="3.5"/>`).join('');
const SCENE = `<svg viewBox="0 0 440 330" aria-hidden="true">
<defs><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop class="led" offset="0" stop-opacity=".85"/><stop class="led" offset="1" stop-opacity=".12"/></linearGradient>
<radialGradient id="hg"><stop offset="0" stop-color="#ff6a1f" stop-opacity=".75"/><stop offset="1" stop-color="#ff6a1f" stop-opacity="0"/></radialGradient>
<linearGradient id="tl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0cf" stop-opacity=".6"/><stop offset="1" stop-color="#fff0cf" stop-opacity="0"/></linearGradient></defs>
<rect width="440" height="330" fill="#7a4326"/><path d="M0 0H440L380 48H60Z" fill="#5a2f1a"/><path d="M0 0L60 48V240L0 330Z" fill="#693820"/><path d="M440 0L380 48V240L440 330Z" fill="#5f321c"/><path d="M0 330L60 240H380L440 330Z" fill="#43210f"/>
${Array.from({ length: 15 }, (_, i) => `<path d="M${80 + i * 20} 48V240" stroke="#5e3019" stroke-width="1.5"/>`).join('')}
<path d="M20 15V300M40 32V270M420 15V300M400 32V270" stroke="#4d2712" stroke-width="1.5"/>
<path class="wash" id="amb" d="M0 0H440V330H0Z" fill="url(#lg)"/><path class="wash" id="top" d="M170 40H270L360 330H80Z" fill="url(#tl)"/>
<ellipse class="wash hot" cx="101" cy="150" rx="120" ry="150" fill="url(#hg)"/><ellipse class="wash hot" cx="339" cy="150" rx="120" ry="150" fill="url(#hg)"/>
<rect class="wash" id="dim" width="440" height="330" fill="#1c0c05"/>${heater(70)}${heater(308)}
<path id="strip" d="M60 48H380L386 43H54Z"/>
<path d="M46 246H394L414 272H26Z" fill="#c98a55"/><path d="M39 255H401M33 263H407" stroke="#8d5730" stroke-width="2"/><path d="M26 272H414V286H26Z" fill="#93592f"/><path d="M52 286H72V330H52ZM368 286H388V330H368Z" fill="#6f3e20"/><path d="M72 286H368V330H72Z" fill="#2c140a" opacity=".55"/></svg>`;
const CSS = `
:host{--ink:var(--primary-text-color,#212121);--soft:var(--secondary-text-color,#727272);--card:var(--ha-card-background,var(--card-background-color,#fff));--line:var(--divider-color,#0000001f);--main:var(--primary-color,#03a9f4);--fill:color-mix(in srgb,var(--ink) 9%,transparent);--on:#fff;display:block}
*{box-sizing:border-box;min-width:0}[hidden]{display:none!important}
ha-card{overflow:hidden;color:var(--ink);font-size:16px;line-height:1.5;max-width:520px;margin-inline:auto}
button,input{font:inherit;color:inherit}button{cursor:pointer;-webkit-tap-highlight-color:transparent}:disabled{cursor:default;opacity:.5}
:focus-visible{outline:3px solid var(--main);outline-offset:2px}
.probe{position:absolute;width:0;height:0;color:var(--main)}
.cabin{position:relative;color:#fff;container-type:inline-size}.cabin svg{display:block;width:100%;height:auto}
.read{position:absolute;inset:23% 25% auto;text-align:center;text-shadow:0 1px 10px #1b0a03cc}
.now{font-size:19.5cqw;font-weight:600;line-height:.9;letter-spacing:-.04em;font-variant-numeric:tabular-nums;margin-left:.2em}
.sub{font-size:17px;line-height:1.25;font-weight:500;margin-top:8px}
.state{position:absolute;left:18px;top:14px;font-weight:600;font-size:17px;text-shadow:0 1px 8px #1b0a03cc}
.lamp{position:absolute;right:10px;top:6px;width:48px;height:48px;padding:0;border:0;border-radius:50%;background:#2b160c88;color:#fff;display:grid;place-items:center}
.cabin .lamp svg{width:26px}.lamp[aria-pressed=true]{background:#fff3dc;color:#6b3412}
.el,#strip{transition:fill .5s}.wash{transition:opacity .6s}.led{transition:stop-color .6s}
.pad{padding:18px}
.msg{background:color-mix(in srgb,var(--error-color,#db4437) 16%,transparent);border-radius:12px;padding:10px 14px;margin-bottom:14px;line-height:1.35}
.two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-bottom:16px}
.two>div{display:flex;justify-content:space-between;align-items:center;gap:6px;background:var(--fill);border-radius:14px;padding:8px 10px 8px 12px}
.two span{line-height:1.25}.two b,.two small{display:block}.two small{font-size:14px;color:var(--soft)}
.tg{flex:none;width:56px;height:44px;border:0;background:none;padding:7px 0}
.tg::before{content:"";display:block;width:56px;height:30px;border-radius:15px;background:radial-gradient(circle at 15px 50%,#fff 10.5px,#0000 11px) color-mix(in srgb,var(--ink) 38%,var(--card))}
.tg[aria-checked=true]::before{background:radial-gradient(circle at 41px 50%,#fff 10.5px,#0000 11px) var(--main)}
.sess{display:grid;grid-template-columns:repeat(auto-fit,minmax(96px,1fr));gap:8px;margin-bottom:18px}
.sess button{border:2px solid transparent;background:var(--fill);border-radius:14px;padding:10px 8px;text-align:left;line-height:1.25;min-height:64px}
.sess b{display:block}.sess span{font-size:14px;color:var(--soft)}.sess [aria-pressed=true]{border-color:var(--main)}
.row,.time{display:flex;justify-content:space-between;align-items:baseline;gap:14px}.row output{font-weight:700;font-size:19px;font-variant-numeric:tabular-nums}
.time b{font-size:34px;line-height:1.2;font-variant-numeric:tabular-nums}.time small{font-size:16px;font-weight:500}
input[type=range]{appearance:none;-webkit-appearance:none;display:block;width:100%;height:44px;margin:0;background:none;cursor:pointer;touch-action:pan-y;--p:50%}
input::-webkit-slider-runnable-track{height:10px;border-radius:5px;background:linear-gradient(90deg,var(--main) var(--p),var(--fill) var(--p))}
input::-moz-range-track{height:10px;border-radius:5px;background:linear-gradient(90deg,var(--main) var(--p),var(--fill) var(--p))}
input::-webkit-slider-thumb{-webkit-appearance:none;width:28px;height:28px;margin-top:-9px;border-radius:50%;background:#fff;border:3px solid var(--main)}
input::-moz-range-thumb{width:22px;height:22px;border-radius:50%;background:#fff;border:3px solid var(--main)}
.lim{display:flex;justify-content:space-between;color:var(--soft);font-size:14px;line-height:1;margin:-4px 0 18px}
.go,.end{display:block;width:100%;min-height:60px;border-radius:16px;font-weight:700;font-size:18px}
.go{position:relative;overflow:hidden;border:0;background:var(--main);color:var(--on);touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
.go i{position:absolute;inset:0;background:color-mix(in srgb,var(--main) 72%,var(--on));transform:scaleX(0);transform-origin:left}.go.hold i{transform:scaleX(1);transition:transform 1s linear}.go span{position:relative}
.end{border:2px solid var(--main);background:none}
.cols{border-top:1px solid var(--line);padding:14px 18px 18px}.cols p{display:flex;justify-content:space-between;margin:0 0 8px}.cols p span{color:var(--soft)}
.sw{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px;justify-items:center}
.sw button{width:46px;height:46px;padding:0;border-radius:50%;border:0;background:var(--c) padding-box;box-shadow:inset 0 0 0 1px #0000001f;display:grid;place-items:center}
.sw [aria-pressed=true]{outline:3px solid var(--ink);outline-offset:2px}.sw .off{background:var(--fill)}
.tile{display:grid;grid-template-columns:56px minmax(0,1fr) auto;gap:14px;align-items:center;padding:12px 16px 12px 12px;cursor:pointer;width:100%;border:0;background:none;text-align:left;font:inherit;color:inherit}
.tile svg{width:56px;height:56px;border-radius:12px;display:block}.tile b,.tile span{display:block;line-height:1.25}.tile span{color:var(--soft);font-size:15px}.tile strong{font-size:26px;font-variant-numeric:tabular-nums}
@media(prefers-reduced-motion:reduce){.el,#strip,.wash,.led{transition:none}}`;

class InfraredSaunaCard extends HTMLElement {
  constructor() { super(); this.attachShadow({ mode: 'open' }); this._draft = {}; this._pend = {}; this._hue = 0; }

  static get translations() { return TEXT; }
  static getStubConfig(hass) {
    const all = Object.keys(hass?.states || {}), dev = e => hass.entities?.[e]?.device_id, cl = all.filter(e => e.startsWith('climate.'));
    const entity = cl.find(e => /sauna/i.test(e)) || cl[0] || '', near = dev(entity) ? all.filter(e => dev(e) === dev(entity)) : [];
    const of = (...d) => near.filter(e => d.includes(e.split('.')[0])), lights = of('light'), sw = of('switch');
    const led = lights.find(e => hasColor(hass.states[e]));
    const guess = { power_entity: sw.find(e => /power/i.test(e)) || (sw.length === 1 ? sw[0] : ''), timer_entity: of('number').find(e => hass.states[e].attributes.unit_of_measurement === 'min'), light_entity: lights.find(e => e !== led), color_light_entity: led };
    return { entity, ...Object.fromEntries(Object.entries(guess).filter(g => g[1])) };
  }
  static getConfigForm() {
    const x = textOf(appHass()), f = x.form, ent = domain => ({ entity: { filter: [{ domain }] } });
    return {
      schema: [
        { name: 'layout', selector: { select: { mode: 'dropdown', options: [{ value: 'full', label: f.full }, { value: 'tile', label: f.tile }] } } },
        { name: 'entity', required: true, selector: ent('climate') },
        { name: 'power_entity', selector: ent(['switch', 'input_boolean']) },
        { name: 'timer_entity', selector: ent(['number', 'input_number']) },
        { name: 'light_entity', selector: ent(['light', 'switch']) },
        { name: 'color_light_entity', selector: ent('light') },
        { name: 'name', selector: { text: {} } },
        { name: 'navigation_path', selector: { navigation: {} } },
        { name: 'rainbow_effect', selector: { text: {} } },
        { name: 'sessions', selector: { object: { multiple: true, label_field: 'name', fields: { name: { label: f.name, required: true, selector: { text: {} } }, minutes: { label: f.minutes, selector: { number: { min: 1, max: 240, mode: 'box' } } }, temperature: { label: f.temperature, selector: { number: { min: 20, max: 250, mode: 'box' } } } } } } },
      ],
      computeLabel: s => f[s.name],
      computeHelper: s => x.help[s.name],
    };
  }
  setConfig(c) {
    if (!c?.entity) throw new Error('infrared-sauna-card: "entity" (a climate entity) is required');
    if (!String(c.entity).startsWith('climate.')) throw new Error('infrared-sauna-card: "entity" must be a climate entity');
    if (c.layout && !['full', 'tile'].includes(c.layout)) throw new Error('infrared-sauna-card: "layout" must be "full" or "tile"');
    if (c.sessions && !Array.isArray(c.sessions)) throw new Error('infrared-sauna-card: "sessions" must be a list');
    this._cfg = c; this._ids = Object.fromEntries(Object.entries(ENTITIES).map(([k, n]) => [k, c[n]]).filter(e => e[1]));
    this._built = false; if (this._hass) this._render();
  }
  getCardSize() { return this._cfg?.layout === 'tile' ? 2 : 14; }
  getGridOptions() { return this._cfg?.layout === 'tile' ? { columns: 6, min_columns: 6, rows: 'auto' } : { columns: 12, min_columns: 9, rows: 'auto' }; }
  set hass(h) {
    const old = this._hass; this._hass = h; if (!this._cfg) return;
    if (old && (langOf(old) !== langOf(h) || old.config?.unit_system?.temperature !== h.config?.unit_system?.temperature)) this._built = false;
    if (!old || !this._built || old.themes !== h.themes || Object.values(this._ids).some(e => old.states[e] !== h.states[e])) this._render();
  }
  connectedCallback() { this._tick = setInterval(() => { if (this._spin) { this._hue = (this._hue + 1) % RAINBOW.length; this._paint(RAINBOW[this._hue]); } }, 1500); if (this._hass && this._cfg) this._render(); }
  disconnectedCallback() { clearInterval(this._tick); clearTimeout(this._held); this._held = 0; }
  $(id) { return this.shadowRoot.getElementById(id); }
  // Current states straight from HA: the card may be removed from the page while the sauna is starting
  _live() { return appHass() || this._hass; }
  _st(k, h = this._hass) { return h.states[this._ids[k]]; }
  // One command at a time with a pause between them: some controllers lose commands that arrive together
  _call(k, service, data = {}) {
    const e = this._ids[k], key = k === 'climate' ? service : k, id = {}; (this._newest ||= {})[key] = id;
    const job = (this._queue || Promise.resolve()).then(async () => {
      await sleep(Math.max(0, (this._sent || 0) + GAP - Date.now()));
      if (this._newest[key] !== id) return; // replaced by a newer choice while waiting
      try { return await this._live().callService(e.split('.')[0], service, { entity_id: e, ...data }); } finally { this._sent = Date.now(); }
    });
    this._queue = job.catch(() => {});
    return job;
  }
  get _unit() { return this._hass.config?.unit_system?.temperature || '°C'; }
  _rainbow(l) { return this._cfg.rainbow_effect || (l?.attributes.effect_list || []).find(e => RAINBOW_NAME.test(e)); }
  _sessions() {
    const x = textOf(this._hass), t = this._unit === '°F' ? 140 : 60;
    if (this._cfg.sessions?.length) return this._cfg.sessions;
    return this._ids.timer ? [[x.short, 15], [x.regular, 25], [x.long, 35]].map(([name, minutes]) => ({ name, minutes, temperature: t })) : [];
  }

  _read(h = this._hass) {
    const c = this._st('climate', h), p = this._st('power', h), l = this._st('led', h), t = this._st('timer', h), a = c?.attributes || {};
    const heat = !bad(c) && c.state !== 'off', pw = this._ids.power ? p?.state === 'on' : heat;
    const col = l?.state !== 'on' ? 'off' : l.attributes.effect && l.attributes.effect === this._rainbow(l) ? 'rainbow' : l.attributes.hs_color ? colorAt(l.attributes.hs_color) : 'white';
    return { ok: !bad(c) && !(this._ids.power && bad(p)), pw, on: pw && heat, now: a.current_temperature, temp: a.temperature, min: bad(t) ? null : Math.round(+t.state), since: t?.last_changed,
      lamp: this._st('lamp', h)?.state === 'on', col, lo: a.min_temp ?? 30, hi: a.max_temp ?? 65, step: a.target_temp_step || 1, tlo: t?.attributes.min ?? 1, thi: t?.attributes.max ?? 60 };
  }
  // Shown value: being dragged > sent but not confirmed yet > chosen for the next start > state from HA
  _view() {
    const s = this._read(), d = this._draft, now = Date.now();
    for (const k of ['temp', 'min', 'col', 'lamp']) { const p = this._pend[k]; if (p && (p.v === s[k] || now > p.t)) delete this._pend[k]; }
    if (!s.pw) { s.col = 'white'; s.lamp = true; }
    for (const k of ['temp', 'min', 'col', 'lamp']) { if (!s.pw && k in d) s[k] = d[k]; if (this._pend[k]) s[k] = this._pend[k].v; if (this._drag?.k === k) s[k] = this._drag.v; }
    s.min ??= s.tlo; s.temp ??= s.hi;
    this._ready = s.on && s.now != null && (s.now >= s.temp || (this._ready && s.now >= s.temp - (this._unit === '°F' ? 4 : 2)));
    s.ready = this._ready; return s;
  }
  _put(k, v) { this._pend[k] = { v, t: Date.now() + 8000 }; setTimeout(() => this._render(), 8100); }

  _send(k, v) {
    this._put(k, v);
    if (k === 'temp') return this._call('climate', 'set_temperature', { temperature: v });
    if (k === 'min') return this._call('timer', 'set_value', { value: v });
    if (k === 'lamp') return this._call('lamp', v ? 'turn_on' : 'turn_off');
    if (v === 'off') return this._call('led', 'turn_off');
    const l = this._st('led');
    return this._call('led', 'turn_on', v === 'rainbow' ? { effect: this._rainbow(l) } : hasColor(l) ? { hs_color: COLORS.find(c => c[0] === v)[1] } : {});
  }
  _choose(o) {
    const s = this._read();
    if ('temp' in o) o.temp = Math.min(s.hi, Math.max(s.lo, o.temp));
    if ('min' in o) o.min = Math.min(s.thi, Math.max(s.tlo, o.min));
    if (s.pw) for (const k in o) this._try(() => this._send(k, o[k])); else Object.assign(this._draft, o);
    this._render();
  }
  async _try(f) { try { this._msg = ''; await f(); } catch (e) { this._msg = 'errCall'; this._render(); } }
  async _until(f, ms) { const end = Date.now() + ms; while (Date.now() < end) { if (f(this._read(this._live()))) return true; await sleep(250); } return false; }

  // Makes Home Assistant show the real values now, it may keep showing the sent ones until the sauna reports something
  async _refresh() { try { await this._live().callService('homeassistant', 'update_entity', { entity_id: Object.values(this._ids) }); await sleep(400); } catch (e) { /* the next report will do */ } }

  // Some saunas ignore the time and temperature while the cabin is off and reset the lights when it turns on,
  // so the choices stay in the card and are sent after the sauna has started.
  async _start(heat) {
    if (this._busy) return;
    const v = this._view(), was = this._read(), has = this._ids, look = was.pw ? {} : { ...(has.led && { col: v.col }), ...(has.lamp && { lamp: v.lamp }) };
    const modes = this._st('climate')?.attributes.hvac_modes || [], mode = modes.includes('heat') ? 'heat' : modes.find(m => m !== 'off') || 'heat';
    this._busy = heat ? 'startSauna' : 'startCabin'; this._abort = false; let warn = ''; this._render();
    await this._try(async () => {
      try {
        if (heat) await this._call('climate', 'set_hvac_mode', { hvac_mode: mode }); else await this._call('power', 'turn_on');
        if (!await this._until(s => s.pw && (!heat || s.on), 10000)) throw new Error('timeout');
        await this._until(() => this._abort, WAKE);
        for (let i = 0; i < 4; i++) {
          if (i) { await this._until(() => this._abort, SETTLE); await this._refresh(); }
          const n = this._read(this._live()), todo = []; if (this._abort || !n.pw) break;
          if (n.temp !== v.temp) todo.push(['temp', v.temp]);
          if (has.timer && n.min !== v.min && !(i && n.min === v.min - 1)) todo.push(['min', v.min]); // may have counted down a minute by now
          for (const k in look) if (n[k] !== look[k]) todo.push([k, look[k]]);
          if (!todo.length && i) break;
          if (i === 3) { warn = 'errConfirm'; break; }
          for (const [k, x] of todo) if (!this._abort) await this._send(k, x);
        }
        this._draft = {};
      } finally { this._busy = ''; }
    });
    if (warn) this._msg = warn;
    this._render();
  }
  async _stop(all) { this._abort = true; this._draft = {}; this._pend = {}; await this._try(async () => { await this._call('climate', 'set_hvac_mode', { hvac_mode: 'off' }); if (all && this._ids.power) await this._call('power', 'turn_off'); }); this._render(); }

  _build() {
    const r = this.shadowRoot, c = this._cfg, x = textOf(this._hass), has = this._ids; this._built = true;
    if (c.layout === 'tile') {
      r.innerHTML = `<style>${CSS}</style><ha-card><button class="tile" id="tile"><svg id="mini" viewBox="0 0 56 56" aria-hidden="true"></svg><div><b>${esc(c.name || 'Sauna')}</b><span id="tsub"></span></div><strong id="tnow"></strong></button></ha-card>`;
      this.$('tile').onclick = () => {
        if (c.navigation_path) { history.pushState(null, '', c.navigation_path); window.dispatchEvent(new CustomEvent('location-changed', { detail: { replace: false } })); }
        else this.dispatchEvent(new CustomEvent('hass-more-info', { bubbles: true, composed: true, detail: { entityId: c.entity } }));
      };
      return;
    }
    const list = this._list = this._sessions();
    r.innerHTML = `<style>${CSS}</style><ha-card><span class="probe" id="probe"></span>
<div class="cabin">${SCENE}<div class="state" id="state" role="status"></div>
<button class="lamp" id="lamp"${has.lamp ? '' : ' hidden'}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4M8.5 14.5a6 6 0 1 1 7 0c-.6.5-.9 1-.9 1.8H9.4c0-.8-.3-1.3-.9-1.8z"/></svg></button>
<div class="read"><div class="now" id="now"></div><div class="sub" id="sub"></div></div></div>
<div class="pad"><div class="msg" id="msg" role="alert" hidden></div>
<div class="two"${has.power ? '' : ' hidden'}><div><span id="pwl"><b>${x.cabin}</b><small id="pws"></small></span><button class="tg" id="pw" role="switch" aria-labelledby="pwl"></button></div><div><span id="htl"><b>${x.heat}</b><small id="hts"></small></span><button class="tg" id="ht" role="switch" aria-labelledby="htl"></button></div></div>
<div class="sess" id="sess">${list.map((s, i) => `<button data-i="${i}"><b>${esc(s.name ?? '')}</b><span>${[s.temperature != null && +s.temperature + '°', has.timer && s.minutes != null && +s.minutes + ' min'].filter(Boolean).join(', ')}</span></button>`).join('')}</div>
<div class="time" id="time"><b><span id="left"></span> <small>min</small></b><span id="until"></span></div>
<div${has.timer ? '' : ' hidden'}><div class="row" id="minr"><span>${x.time}</span><output id="mino"></output></div><input type="range" id="min" step="1"><div class="lim"><span id="tlo"></span><span id="thi"></span></div></div>
<div class="row"><span>${x.temperature}</span><output id="tempo"></output></div><input type="range" id="temp" aria-label="${x.temperature}"><div class="lim"><span id="lo"></span><span id="hi"></span></div>
<button class="go" id="go"><i></i><span id="gol"></span></button><button class="end" id="end">${x.end}</button></div>
<div class="cols"${has.led ? '' : ' hidden'}><p><b id="ctitle"></b><span id="cname"></span></p><div class="sw" id="sw">${COLORS.map((k, i) => k[0] === 'off' ? `<button class="off" data-i="${i}" aria-label="${x.colorOff}"><svg width="20" viewBox="0 0 20 20" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M4 4l12 12M16 4L4 16"/></svg></button>` : `<button data-i="${i}" aria-label="${x.colors[k[0]]}" title="${x.colors[k[0]]}" style="--c:${k[2] ? `linear-gradient(${k[2]},${k[2]})` : `conic-gradient(${RAINBOW.join()},${RAINBOW[0]})`}"></button>`).join('')}</div></div></ha-card>`;
    for (const k of ['temp', 'min']) {
      const e = this.$(k);
      e.oninput = () => { this._drag = { k, v: +e.value }; this._render(); };
      e.onchange = () => { this._drag = null; this._choose({ [k]: +e.value }); };
    }
    const pick = (id, f) => this.$(id).addEventListener('click', ev => { const b = ev.target.closest('[data-i]'); if (b && !b.disabled) f(+b.dataset.i); });
    pick('sess', i => this._choose({ ...(list[i].temperature != null && { temp: +list[i].temperature }), ...(has.timer && list[i].minutes != null && { min: +list[i].minutes }) }));
    pick('sw', i => this._choose({ col: COLORS[i][0] }));
    this.$('lamp').onclick = () => this._choose({ lamp: !this._view().lamp });
    this.$('pw').onclick = () => this._read().pw ? this._stop(true) : this._start(false);
    this.$('ht').onclick = () => this._read().on ? this._stop(false) : this._start(true);
    this.$('end').onclick = () => this._stop(true);
    const go = this.$('go');
    const drop = () => { clearTimeout(this._held); this._held = 0; go.classList.remove('hold'); this._render(); };
    const press = () => { if (this._held || go.disabled) return; go.classList.add('hold'); this._held = setTimeout(() => { drop(); this._start(true); }, 1000); this._render(); };
    go.onpointerdown = e => { if (e.button === 0) press(); };
    for (const e of ['pointerup', 'pointerleave', 'pointercancel', 'blur']) go.addEventListener(e, drop);
    go.onkeydown = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); press(); } };
    go.onkeyup = drop; go.oncontextmenu = e => e.preventDefault();
  }
  _paint(c) { this.shadowRoot.querySelectorAll('stop.led').forEach(e => e.setAttribute('stop-color', c)); this.$('strip')?.setAttribute('fill', c); }

  _render() {
    if (!this._hass || !this._cfg) return; if (!this._built) this._build();
    const x = textOf(this._hass), has = this._ids, s = this._view(), T = (id, v) => { const e = this.$(id); if (e.textContent !== String(v)) e.textContent = v; };
    const say = (k, v) => x[k].replace(/\{\w\}/, () => v), deg = v => v == null ? '–' : Math.round(v) + '°', unit = this._unit, room = unit === '°F' ? 72 : 22;
    const frac = s.on ? Math.max(1 / BARS, Math.min(1, s.ready ? 1 : ((s.now ?? room) - room) / Math.max(1, s.temp - room))) : 0, off = !has.led || s.col === 'off';
    const hex = s.col === 'rainbow' ? RAINBOW[this._hue] : COLORS.find(c => c[0] === s.col)?.[2] || '#000';
    if (this._cfg.layout === 'tile') {
      T('tnow', s.ok ? deg(s.now) : '');
      T('tsub', !s.ok ? x.unavailable : s.on ? (s.ready ? x.ready : say('tileHeating', deg(s.temp))) + (has.timer ? ', ' + say('left', s.min) : '') : s.pw ? x.tileCabin : x.off);
      this.$('mini').innerHTML = `<rect width="56" height="56" fill="#693820"/><rect width="56" height="56" fill="${hex}" opacity="${s.pw && !off && s.col !== 'white' ? .45 : 0}"/>` + [0, 1, 2, 3, 4].map(i => `<rect x="13" y="${41 - i * 8}" width="30" height="4.5" rx="2" fill="${i < Math.ceil(frac * 5) ? '#ff7a35' : '#3a1d0e'}"/>`).join('');
      return;
    }
    const lit = Math.round(frac * BARS), dis = !s.ok || !!this._busy;
    this.shadowRoot.querySelectorAll('.el').forEach(e => { const i = +e.dataset.i; e.setAttribute('fill', i < lit ? (i === lit - 1 && !s.ready ? '#ffc27a' : '#ff6a2a') : '#4a2a1c'); });
    this.shadowRoot.querySelectorAll('.hot').forEach(e => { e.style.opacity = frac; });
    this._spin = !off && s.col === 'rainbow' && !matchMedia('(prefers-reduced-motion:reduce)').matches; this._paint(off ? '#3a1d0e' : hex);
    this.$('amb').style.opacity = off ? 0 : s.col === 'white' ? .3 : .8; this.$('top').style.opacity = has.lamp && s.lamp && s.pw ? .9 : 0; this.$('dim').style.opacity = s.pw ? 0 : .5;
    T('now', deg(s.ok ? s.now : null)); T('sub', !s.ok ? x.offline : s.on ? (s.ready ? x.reached : say('heatingTo', deg(s.temp))) : x.inCabin);
    T('state', !s.ok ? x.unavailable : this._busy ? x[this._busy] : s.on ? (has.timer && s.min <= 5 ? x.ending : s.ready ? x.ready : x.heating) : s.pw ? x.cabinOn : x.off);
    const warn = !s.ok ? x.errOffline : x[this._msg] || ''; this.$('msg').hidden = !warn; T('msg', warn);
    this.$('pw').setAttribute('aria-checked', s.pw); this.$('ht').setAttribute('aria-checked', s.on); T('pws', s.pw ? x.on_ : x.off_); T('hts', s.on ? x.on_ : x.off_);
    this.$('lamp').setAttribute('aria-pressed', s.lamp); this.$('lamp').setAttribute('aria-label', s.pw ? x.lamp : x.lampStart);
    this.$('sess').hidden = s.on || !this._list.length; this.$('minr').hidden = this.$('go').hidden = s.on; this.$('time').hidden = !s.on || !has.timer; this.$('end').hidden = !s.on;
    this.$('temp').step = s.step;
    for (const [k, lo, hi] of [['min', s.tlo, s.thi], ['temp', s.lo, s.hi]]) { const e = this.$(k); e.min = lo; e.max = hi; if (this._drag?.k !== k) e.value = s[k]; e.style.setProperty('--p', Math.max(0, Math.min(1, (s[k] - lo) / (hi - lo))) * 100 + '%'); e.disabled = dis; }
    this.$('min').setAttribute('aria-label', s.on ? x.timeLeft : x.timeSet);
    T('mino', s.min + ' min'); T('left', s.min); T('tempo', s.temp + unit); T('tlo', s.tlo + ' min'); T('thi', s.thi + ' min'); T('lo', s.lo + unit); T('hi', s.hi + unit);
    const from = this._drag?.k === 'min' || this._pend.min || !s.since ? Date.now() : Date.parse(s.since), tf = this._hass.locale?.time_format;
    T('until', say('until', new Date(from + s.min * 6e4).toLocaleTimeString(langOf(this._hass), { hour: 'numeric', minute: '2-digit', ...(tf === '12' && { hour12: true }), ...(tf === '24' && { hour12: false }) })));
    [...this.$('sess').children].forEach((b, i) => { const q = this._list[i]; b.setAttribute('aria-pressed', (q.temperature == null || +q.temperature === s.temp) && (!has.timer || q.minutes == null || +q.minutes === s.min)); b.disabled = dis; });
    const l = this._st('led'), fx = this._rainbow(l), rgbLed = hasColor(l), out = bad(l);
    [...this.$('sw').children].forEach((b, i) => { const id = COLORS[i][0]; b.hidden = !out && !(['white', 'off'].includes(id) || (id === 'rainbow' ? fx : rgbLed)); b.setAttribute('aria-pressed', id === s.col); b.disabled = dis || out; });
    T('ctitle', s.pw ? x.color : x.colorStart); T('cname', x.colors[s.col]); T('gol', this._busy ? x.starting : this._held ? x.holding : x.hold);
    for (const id of ['go', 'lamp']) this.$(id).disabled = dis;
    // Turning off works also while the sauna is starting
    for (const [id, on] of [['pw', s.pw], ['ht', s.on], ['end', s.on]]) this.$(id).disabled = !s.ok || (!!this._busy && !on);
    const rgb = getComputedStyle(this.$('probe')).color.match(/[\d.]+/g); if (rgb) { const [r, g, b] = rgb.map(v => (v / 255) ** 2.2); this.style.setProperty('--on', .2126 * r + .7152 * g + .0722 * b > .18 ? '#14100a' : '#fff'); }
  }
}
if (!customElements.get('infrared-sauna-card')) customElements.define('infrared-sauna-card', InfraredSaunaCard);
window.customCards = window.customCards || [];
window.customCards.push({ type: 'infrared-sauna-card', name: 'Infrared Sauna Card', description: 'Infrared sauna: session, time, temperature and lights', documentationURL: 'https://github.com/piotr-romanowski/ha-infrared-sauna-card' });
console.info(`infrared-sauna-card ${VERSION}`);
}
