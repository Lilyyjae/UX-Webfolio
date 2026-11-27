// One-off: sample land points on a lat/lon grid for the homepage globe.
// Run: node scripts/build-globe-dots.mjs  → src/components/Globe/globeDots.json
import { readFileSync, writeFileSync } from 'node:fs';
import { geoContains } from 'd3-geo';
import { feature } from 'topojson-client';

const topo = JSON.parse(readFileSync(new URL('../node_modules/world-atlas/land-110m.json', import.meta.url)));
const land = feature(topo, topo.objects.land);

const STEP = 2.6; // degrees between dot rows
const dots = [];
for (let lat = -84; lat <= 84; lat += STEP) {
  // Fewer dots per row toward the poles so spacing stays even on the sphere.
  const n = Math.max(1, Math.round((360 / STEP) * Math.cos((lat * Math.PI) / 180)));
  for (let i = 0; i < n; i++) {
    const lon = -180 + (i + 0.5) * (360 / n);
    if (geoContains(land, [lon, lat])) dots.push([+lon.toFixed(2), +lat.toFixed(2)]);
  }
}
writeFileSync(new URL('../src/components/Globe/globeDots.json', import.meta.url), JSON.stringify(dots));
console.log(`${dots.length} land dots`);
