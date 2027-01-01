// Makes cams.json: public webcams from four open lists. Run by .github/workflows/rovers.yml. Usage: node tools/cams.mjs output.json
// A list that does not answer keeps its rows from the previous copy, so one failure never empties the map.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';

const at = process.env.CAMS_TEST; // the tests put a local server here
const from = url => at ? at + '/' + url.split('/')[2] : url;
const agent = 'solar-map (+https://github.com/' + (process.env.GITHUB_REPOSITORY || 'vktrbot/solar-map') + ')';
async function json(url, options = {}) {
  const answer = await fetch(from(url), { ...options, headers: { 'User-Agent': agent, Accept: 'application/json', ...options.headers }, signal: AbortSignal.timeout(200000) });
  if (!answer.ok) throw new Error('HTTP ' + answer.status);
  return answer.json();
}
const clean = text => String(text ?? '').replace(/<[^>]*>/g, ' ').replace(/[\u0000-\u001f\s]+/g, ' ').trim().slice(0, 90);
const yes = v => !!v && !['0', 'false', 'no'].includes(String(v));
const round = v => Math.round(v * 1e5) / 1e5;
const place = (lon, lat) => Number.isFinite(lon) && Number.isFinite(lat) && Math.abs(lat) <= 85 && Math.abs(lon) <= 180 && (lon || lat);
// Only ordinary web addresses. A bare IP address usually means a camera its owner never meant to publish, so those stay out.
function link(text) {
  try {
    const url = new URL(String(text).split(/;\s*(?=https?:)/)[0].trim());
    if (!/^https?:$/.test(url.protocol) || url.username || url.password || url.href.length > 300) return '';
    if (/^[\d.]+$|^\[|^localhost$|\.local$/.test(url.hostname) || !url.hostname.includes('.')) return '';
    return url.href;
  } catch { return ''; }
}

// MeteoSwiss: weather cameras, Swiss coordinates turned into latitude and longitude with swisstopo's approximation (better than 1 m)
async function meteo() {
  const list = await json('https://data.geo.admin.ch/ch.meteoschweiz.messnetz-webcams/ch.meteoschweiz.messnetz-webcams_en.json');
  return list.features.map(f => {
    const image = link((/<img[^>]+src=["'](https:[^"']+)/i.exec(f.properties?.description || '')?.[1] || '').replace(/&amp;/g, '&'));
    let [e, n] = f.geometry?.coordinates || [];
    if (e > 1e5) {
      if (e < 2e6) { e += 2e6; n += 1e6; }
      const y = (e - 2.6e6) / 1e6, x = (n - 1.2e6) / 1e6;
      e = (2.6779094 + 4.728982 * y + 0.791484 * y * x + 0.1306 * y * x * x - 0.0436 * y ** 3) / 0.36;
      n = (16.9023892 + 3.238272 * x - 0.270978 * y * y - 0.002528 * x * x - 0.0447 * y * y * x - 0.014 * x ** 3) / 0.36;
    }
    return image && place(e, n) && [round(e), round(n), clean(f.properties.station_name), image];
  }).filter(Boolean);
}
// foto-webcam.eu: its own cameras may be shown, those of partners are only linked
async function foto() {
  const list = await json('https://www.foto-webcam.eu/webcam/include/metadata.php');
  return list.cams.map(c => {
    const lon = Number(c.longitude), lat = Number(c.latitude), url = link(c.link), own = /^https?:\/\/(?:www\.)?foto-webcam\.eu\/webcam\/([\w-]+)\/?$/.exec(url)?.[1];
    return !yes(c.offline) && !yes(c.hidden) && url && place(lon, lat) && [round(lon), round(lat), clean(c.title || c.name), !yes(c.partner) && own ? own : url];
  }).filter(Boolean);
}
// Finland: road weather cameras, each with one or more views
async function fin() {
  const list = await json('https://tie.digitraffic.fi/api/weathercam/v1/stations', { headers: { 'Digitraffic-User': 'solar-map' } });
  return list.features.map(f => {
    const p = f.properties, [lon, lat] = f.geometry?.coordinates || [], views = (p.presets || []).filter(v => v.inCollection && /^C\d+$/.test(v.id)).map(v => v.id);
    return p.collectionStatus === 'GATHERING' && views.length && place(lon, lat) && [round(lon), round(lat), clean(p.name.replace(/^([a-z]+\d+)_(.+)$/i, '$2, $1').replace(/_/g, ' ')), views.join()];
  }).filter(Boolean);
}
// OpenStreetMap: everything whose owner's webcam address is written on the map, worldwide
async function osm() {
  const query = '[out:json][timeout:170];nwr["contact:webcam"~"^https?://"];out tags center;';
  let list;
  for (const server of ['https://overpass-api.de/api/interpreter', 'https://overpass.private.coffee/api/interpreter']) {
    try { list = await json(server, { method: 'POST', body: new URLSearchParams({ data: query }) }); if (list.elements?.length) break; } catch (error) { console.log(server, error.message); }
  }
  if (!list?.elements?.length) throw new Error('no server answered');
  return list.elements.map(o => {
    const t = o.tags, lon = o.lon ?? o.center?.lon, lat = o.lat ?? o.center?.lat, url = link(t['contact:webcam']);
    return url && !/\bfoto-webcam\.eu$/.test(new URL(url).hostname) && place(lon, lat) && [round(lon), round(lat), clean(t['name:en'] || t.name || t.description || t.operator), url];
  }).filter(Boolean);
}

const target = process.argv[2] || 'cams.json';
let old = {};
try { old = JSON.parse(await readFile(target, 'utf8')).parts || {}; } catch { }
const parts = {}, lists = { meteo: [meteo, 20], foto: [foto, 50], fin: [fin, 200], osm: [osm, 500] };
let fresh = 0;
for (const [id, [read, least]] of Object.entries(lists)) {
  try {
    if (id === 'osm' && old.osm && Date.now() - Date.parse(old.osm.when) < 20 * 36e5) { parts.osm = old.osm; console.log('osm: copy is from today, kept'); continue; }
    const rows = await read();
    if (rows.length < least) throw new Error('only ' + rows.length + ' cameras');
    parts[id] = { when: new Date().toISOString(), rows }; fresh++;
    console.log(id + ':', rows.length, 'cameras');
  } catch (error) {
    console.log('::warning::' + id + ' did not work: ' + error.message + (old[id] ? ', the previous copy stays' : ''));
    if (old[id]) parts[id] = old[id];
  }
}
if (!fresh) { console.log('nothing new'); process.exit(1); }
await mkdir(dirname(target), { recursive: true });
await writeFile(target, JSON.stringify({ updated: new Date().toISOString(), parts }));
