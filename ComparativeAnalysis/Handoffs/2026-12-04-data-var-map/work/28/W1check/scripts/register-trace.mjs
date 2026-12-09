// register-trace.mjs : node --import this. Every unit() call of the stack is counted (hits by address, misses by address
// and by the station key in hand) and written to $TRACE_OUT when the process ends. No value changes.
import fs from 'node:fs'; import { register } from 'node:module';
register('./trace-hook.mjs', import.meta.url);
const hits = new Map(); const misses = new Map();
globalThis.__TRACE = { push([addr, hit, key, who]) { if (hit) hits.set(addr, (hits.get(addr) || 0) + 1); else { const k = `${addr}\t${who ?? ''}\t${key ?? ''}`; misses.set(k, (misses.get(k) || 0) + 1); } } };
process.on('exit', () => { if (process.env.TRACE_OUT) fs.writeFileSync(process.env.TRACE_OUT, JSON.stringify({ hits: [...hits], misses: [...misses] })); });
