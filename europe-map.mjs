// Generates europe-map.json, the country outlines drawn by cv-map.mjs: one SVG
// path per country, projected, simplified and cropped to the part shown. Only
// needs to be run again when the projection, the crop or the level of detail
// changes:
//
//     curl -LO https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-50m.json
//     node europe-map.mjs countries-50m.json
//
// That file is Natural Earth's 1:50m country map (public domain) as TopoJSON.
// In it, neighbouring countries share the line ("arc") of their border, so it
// can be simplified once for both and no gaps open up between them.
import { readFileSync, writeFileSync } from 'node:fs';
import { UNIT, VIEW, project } from './cv-map.mjs';

// How far (in km) a simplified line may stray from the original, and the
// smallest island, lake or microstate (in km²) worth drawing.
const TOLERANCE = 6;
const MIN_AREA = 700;

const COUNTRIES = [
    'Albania', 'Andorra', 'Austria', 'Belarus', 'Belgium', 'Bosnia and Herz.', 'Bulgaria', 'Croatia',
    'Czechia', 'Denmark', 'Estonia', 'Faeroe Is.', 'Finland', 'France', 'Germany', 'Greece', 'Hungary',
    'Iceland', 'Ireland', 'Italy', 'Kosovo', 'Latvia', 'Liechtenstein', 'Lithuania', 'Luxembourg',
    'Macedonia', 'Malta', 'Moldova', 'Monaco', 'Montenegro', 'Netherlands', 'Norway', 'Poland',
    'Portugal', 'Romania', 'Russia', 'San Marino', 'Serbia', 'Slovakia', 'Slovenia', 'Spain', 'Sweden',
    'Switzerland', 'Turkey', 'Ukraine', 'United Kingdom', 'Vatican', 'Åland',
];

const topology = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const { scale, translate } = topology.transform;

// Douglas-Peucker: keeps the point farthest from the line between the ends,
// and repeats on both sides of it, until all are within the tolerance.
function simplify(points) {
    if (points.length < 3) return points;
    const [ax, ay] = points[0];
    const [bx, by] = points.at(-1);
    const lengthSquared = (bx - ax) ** 2 + (by - ay) ** 2;
    let farthest = 0;
    let distance = 0;
    for (let i = 1; i < points.length - 1; i++) {
        const [x, y] = points[i];
        const t = lengthSquared && Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / lengthSquared));
        const d = Math.hypot(x - ax - t * (bx - ax), y - ay - t * (by - ay));
        if (d > distance) [farthest, distance] = [i, d];
    }
    if (distance <= TOLERANCE) return [points[0], points.at(-1)];
    return [...simplify(points.slice(0, farthest + 1)).slice(0, -1), ...simplify(points.slice(farthest))];
}

const arcs = topology.arcs.map(arc => {
    let [x, y] = [0, 0];
    return simplify(arc.map(([dx, dy]) => {
        x += dx;
        y += dy;
        return project(x * scale[0] + translate[0], y * scale[1] + translate[1]);
    }));
});

// A negative index ~i stands for arc i, backwards. Each arc starts where the
// previous one ended, and the last ends at the start of the ring.
const ringPoints = ring => ring.flatMap(i => (i < 0 ? arcs[~i].toReversed() : arcs[i]).slice(0, -1));

const area = points => Math.abs(points.reduce((sum, [x, y], i) => {
    const [nextX, nextY] = points[(i + 1) % points.length];
    return sum + x * nextY - nextX * y;
}, 0)) / 2;

// Sutherland-Hodgman, one side of the crop at a time, leaving a margin so the
// cut edges themselves are out of sight.
const MARGIN = 40;
function crop(points) {
    const sides = [
        [0, 1, VIEW.left - MARGIN],
        [0, -1, VIEW.left + VIEW.width + MARGIN],
        [1, 1, VIEW.top - MARGIN],
        [1, -1, VIEW.top + VIEW.height + MARGIN],
    ];
    return sides.reduce((ring, [axis, sign, limit]) => ring.flatMap((point, i) => {
        const previous = ring.at(i - 1);
        const inside = sign * (point[axis] - limit) >= 0;
        if (inside === sign * (previous[axis] - limit) >= 0) return inside ? [point] : [];
        const t = (limit - previous[axis]) / (point[axis] - previous[axis]);
        const cut = [0, 1].map(k => previous[k] + t * (point[k] - previous[k]));
        return inside ? [cut, point] : [cut];
    }), points);
}

// Relative coordinates, which are shorter.
function ringPath(points) {
    const rounded = points.map(point => point.map(value => Math.round(value / UNIT)));
    const steps = rounded
        .map(([x, y], i) => (i ? [x - rounded[i - 1][0], y - rounded[i - 1][1]] : [x, y]))
        .filter(([dx, dy], i) => i === 0 || dx || dy);
    return `M${steps.map((step, i) => `${i === 1 ? 'l' : ''}${step.join(' ')}`).join(' ')}z`.replace(/ (?=[-l])/g, '');
}

const result = {};
for (const name of COUNTRIES) {
    const geometry = topology.objects.countries.geometries.find(g => g.properties.name === name);
    if (!geometry) throw new Error(`No country named "${name}"`);
    const polygons = geometry.type === 'Polygon' ? [geometry.arcs] : geometry.arcs;
    const path = polygons.flat()
        .map(ring => crop(ringPoints(ring)))
        .filter(points => points.length > 2 && area(points) >= MIN_AREA)
        .map(ringPath)
        .join('');
    if (path) result[name] = path;
}

const json = JSON.stringify(result, null, 1);
writeFileSync(new URL('europe-map.json', import.meta.url), `${json}\n`);
console.log(`europe-map.json: ${Object.keys(result).length} countries, ${(json.length / 1024).toFixed(1)} KB`);
