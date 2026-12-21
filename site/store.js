// Storage layer: the only file that knows WHERE progress is kept.
// Today it is the browser's localStorage. To move to a backend later
// (Supabase, an ASP.NET Core API...), replace load/persist here and the UI stays untouched.

const STORAGE_KEY = 'lj-tracker-v1';

/** @typedef {{s:0|1|2, h:number, n:string, u:string}} TopicProgress  s=status, h=extra hours, n=notes, u=write-up URL */
/** @typedef {{d:string, t:string, m:number, n:string, at:number}} LogEntry  d=date, t=topic id, m=minutes, n=note */

export function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    return sanitizeBackup(raw || {});
  } catch {
    return { progress: {}, log: {} };
  }
}

export function persist(progress, log) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ P: progress, L: log }));
    return true;
  } catch {
    return false; // private mode or storage full
  }
}

export function exportBackup(progress, log) {
  return JSON.stringify({ P: progress, L: log }, null, 2);
}

/**
 * Validates untrusted JSON (a pasted backup) field by field.
 * Unknown keys are dropped, types are coerced. Never trust input, even your own.
 */
export function sanitizeBackup(obj, validTopicIds) {
  const progress = {};
  const log = {};
  for (const [id, v] of Object.entries(obj.P || {})) {
    if (validTopicIds && !validTopicIds.has(id)) continue;
    progress[id] = {
      s: [0, 1, 2].includes(v?.s) ? v.s : 0,
      h: Math.max(0, Number(v?.h) || 0),
      n: String(v?.n ?? ''),
      u: String(v?.u ?? ''),
    };
  }
  for (const [k, v] of Object.entries(obj.L || {})) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(v?.d)) continue;
    log[k] = {
      d: v.d,
      t: String(v.t ?? ''),
      m: Math.max(0, Number(v.m) || 0),
      n: String(v.n ?? ''),
      at: Number(v.at) || Date.now(),
    };
  }
  return { progress, log };
}
