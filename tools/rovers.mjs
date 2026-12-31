// Makes the small rovers.json that the page reads: all stops of both rovers from NASA's public files.
// Run by .github/workflows/rovers.yml. Usage: node tools/rovers.mjs output.json
import { writeFile, mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';

const base = process.env.NASA || 'https://mars.nasa.gov';
const files = {
  msl: base + '/mmgis-maps/MSL/Layers/json/MSL_waypoints.json',
  m20: base + '/mmgis-maps/M20/Layers/json/M20_waypoints.json'
};

async function stops(url) {
  for (let n = 1; ; n++) {
    try {
      const answer = await fetch(url, { signal: AbortSignal.timeout(60000) });
      if (!answer.ok) throw new Error('HTTP ' + answer.status);
      const list = (await answer.json()).features
        .map(f => [f.geometry?.coordinates?.[0], f.geometry?.coordinates?.[1], f.properties?.sol, f.properties?.dist_km ?? 0].map(Number))
        .filter(q => q.every(Number.isFinite))
        .sort((a, b) => a[2] - b[2] || a[3] - b[3]);
      if (list.length < 100) throw new Error('only ' + list.length + ' stops');
      return list;
    } catch (error) {
      if (n === 4) throw new Error(url + ': ' + error.message);
      await new Promise(done => setTimeout(done, n * 10000 * (process.env.NASA ? 0 : 1)));
    }
  }
}

// longitude and latitude in millionths of a degree (6 cm), sol, metres driven; every stop is written as the change from the one before
function pack(list) {
  const last = [0, 0, 0, 0], out = [];
  for (const [lon, lat, sol, km] of list) {
    const now = [Math.round(lon * 1e6), Math.round(lat * 1e6), sol, Math.round(km * 1000)];
    now.forEach((v, i) => { out.push(v - last[i]); last[i] = v; });
  }
  return out;
}

const rovers = {};
for (const [id, url] of Object.entries(files)) {
  const list = await stops(url), end = list[list.length - 1];
  rovers[id] = pack(list);
  console.log(id, list.length, 'stops, last on sol', end[2], 'at', end[1], end[0], end[3], 'km');
}
const target = process.argv[2] || 'rovers.json';
await mkdir(dirname(target), { recursive: true });
await writeFile(target, JSON.stringify({ updated: new Date().toISOString(), source: 'NASA/JPL-Caltech', rovers }));
