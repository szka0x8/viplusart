import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const dirs = process.argv.slice(2).length ? process.argv.slice(2) : ['src/lib/art', 'src/lib/assets', 'static'];

function strip(buf) {
	if (buf[0] !== 0xff || buf[1] !== 0xd8) return null;
	const out = [buf.subarray(0, 2)];
	let i = 2;
	let removed = 0;
	while (i < buf.length) {
		if (buf[i] !== 0xff) return null;
		const m = buf[i + 1];
		if (m === 0xda) {
			out.push(buf.subarray(i));
			break;
		}
		const len = buf.readUInt16BE(i + 2);
		const seg = buf.subarray(i, i + 2 + len);
		const xmpC2pa = m === 0xe1 && seg.includes('c2pa');
		if (m === 0xeb || xmpC2pa) removed += seg.length;
		else out.push(seg);
		i += 2 + len;
	}
	return removed ? { data: Buffer.concat(out), removed } : null;
}

function stripSvg(buf) {
	const s = buf.toString('utf8');
	const out = s
		.replace(/<metadata>\s*<c2pa:manifest>[\s\S]*?<\/c2pa:manifest>\s*<\/metadata>/g, '')
		.replace(/\s+xmlns:c2pa="[^"]*"/g, '');
	return out !== s ? { data: Buffer.from(out), removed: buf.length - Buffer.byteLength(out) } : null;
}

let total = 0;
for (const dir of dirs) {
	for (const f of readdirSync(dir)) {
		const svg = /\.svg$/i.test(f);
		if (!svg && !/\.jpe?g$/i.test(f)) continue;
		const p = join(dir, f);
		const r = (svg ? stripSvg : strip)(readFileSync(p));
		if (!r) continue;
		writeFileSync(p, r.data);
		total++;
		console.log(`${p}: -${r.removed} bytes`);
	}
}
console.log(total ? `cleaned ${total} file(s)` : 'all clean');
