/*
 * UniKey Configurator core: protocol parsing, validation and entity table.
 * Pure functions shared by the browser UI and tests.
 */
(function (root) {
  'use strict';

  const KEY_COUNT = 16;
  const MAX_CODE = 0x10FFFF;
  const MAX_COMMAND_LENGTH = 31;
  const ENTITY_SIZE = 28;
  const FORMAT_VERSION = 1;

  function maxEntityLength(key) {
    // Command is eN=S. 31 characters total: eN= is 3 chars for N 0..9 and 4 for 10..15.
    return Number(key) < 10 ? ENTITY_SIZE : ENTITY_SIZE - 1;
  }

  function checkCode(code) {
    if (!Number.isInteger(code)) return { ok: false, error: 'not-integer', warning: null };
    if (code < 0 || code > MAX_CODE) return { ok: false, error: 'out-of-range', warning: null };
    if (code >= 0xD800 && code <= 0xDFFF) return { ok: false, error: 'surrogate', warning: null };
    return { ok: true, error: null, warning: code === 0 ? 'zero' : null };
  }

  function codeToString(code) {
    if (!Number.isInteger(code) || code < 0 || code > MAX_CODE || (code >= 0xD800 && code <= 0xDFFF)) {
      return '\uFFFD';
    }
    try { return String.fromCodePoint(code); } catch (e) { return '\uFFFD'; }
  }

  function formatCode(code) {
    if (!Number.isInteger(code) || code < 0) return 'U+?';
    return 'U+' + code.toString(16).toUpperCase().padStart(4, '0');
  }

  function parseDecimal(text) {
    const s = String(text == null ? '' : text).trim();
    if (!/^[0-9]+$/.test(s)) return { ok: false, error: 'format' };
    if (s.length > 10) return { ok: false, error: 'out-of-range' };
    const code = Number(s);
    const check = checkCode(code);
    return check.ok ? { ok: true, code: code, warning: check.warning } : { ok: false, error: check.error };
  }

  function parseHex(text) {
    let s = String(text == null ? '' : text).trim();
    if (/^0x/i.test(s)) s = s.slice(2);
    if (!/^[0-9a-fA-F]+$/.test(s)) return { ok: false, error: 'format' };
    if (s.length > 8) return { ok: false, error: 'out-of-range' };
    const code = parseInt(s, 16);
    const check = checkCode(code);
    return check.ok ? { ok: true, code: code, warning: check.warning } : { ok: false, error: check.error };
  }

  function parseOneCodePoint(text) {
    const s = String(text == null ? '' : text);
    if (s.length === 0) return { ok: false, error: 'empty' };
    const all = Array.from(s);
    const trimmed = s.trim();
    let chosen;
    if (trimmed.length === 0) {
      // The input is only whitespace: accept it when it is exactly one character (e.g. a space).
      if (all.length === 1) chosen = all[0];
      else return { ok: false, error: 'multiple' };
    } else {
      const trimmedPoints = Array.from(trimmed);
      if (trimmedPoints.length !== 1) return { ok: false, error: 'multiple' };
      chosen = trimmedPoints[0];
    }
    return { ok: true, code: chosen.codePointAt(0), char: chosen };
  }

  function normalizeEntity(raw) {
    let s = String(raw == null ? '' : raw).trim();
    while (s.charAt(0) === '&') s = s.slice(1);
    while (s.charAt(s.length - 1) === ';') s = s.slice(0, -1);
    return s;
  }

  function checkEntity(key, entity) {
    const s = String(entity == null ? '' : entity);
    if (s.length === 0) return { ok: true, error: null };
    if (s.length > maxEntityLength(key)) {
      return { ok: false, error: 'too-long', max: maxEntityLength(key) };
    }
    if (/[\s;&\u0000-\u001F\u007F]/.test(s)) return { ok: false, error: 'bad-char' };
    return { ok: true, error: null };
  }

  function sortEntityNames(a, b) {
    const al = a === a.toLowerCase() ? 0 : 1;
    const bl = b === b.toLowerCase() ? 0 : 1;
    if (al !== bl) return al - bl;
    if (a.length !== b.length) return a.length - b.length;
    return a < b ? -1 : a > b ? 1 : 0;
  }

  function buildEntityIndex(entities) {
    const byName = new Map();
    const byCode = new Map();
    if (Array.isArray(entities)) {
      for (let i = 0; i < entities.length; i++) {
        const row = entities[i];
        if (!Array.isArray(row) || typeof row[0] !== 'string') continue;
        const name = row[0];
        const val = row[1];
        const cps = Array.isArray(val) ? val.slice() : [val];
        if (!cps.length || !cps.every(Number.isInteger)) continue;
        const entry = { name: name, codepoints: cps, code: cps.length === 1 ? cps[0] : null, multi: cps.length > 1 };
        byName.set(name, entry);
        if (entry.code !== null) {
          if (!byCode.has(entry.code)) byCode.set(entry.code, []);
          byCode.get(entry.code).push(name);
        }
      }
    }
    byCode.forEach(function (names) { names.sort(sortEntityNames); });
    return {
      byName: byName,
      byCode: byCode,
      count: byName.size,
      lookupName: function (name) { return byName.get(name) || null; },
      lookupCode: function (code) { return (byCode.get(code) || []).slice(); }
    };
  }

  function parseKeyLine(line) {
    const m = /^Key_(\d+):\s*(\d+)\s*\(0x([0-9A-Fa-f]+)\)/.exec(line);
    if (!m) return null;
    const key = Number(m[1]);
    if (key < 0 || key >= KEY_COUNT) return null;
    const dec = Number(m[2]);
    const hex = parseInt(m[3], 16);
    const code = Number.isSafeInteger(dec) ? dec : hex;
    const em = /"&([^;]*);"\s*$/.exec(line);
    return { key: key, code: code, entity: em ? em[1] : '' };
  }

  function parseConfigLine(line) {
    const key = parseKeyLine(line);
    if (key) return { type: 'key', key: key.key, code: key.code, entity: key.entity };
    const gm = /^Green light for\s+(WIN|GNOME)\b/.exec(line);
    if (gm) return { type: 'green', greenWin: gm[1] === 'WIN' };
    const tm = /^Test mode:\s*(ON|OFF)\b/.exec(line);
    if (tm) return { type: 'test', testMode: tm[1] === 'ON' };
    const vm = /^UniKey\s+(v[0-9.]+)/.exec(line);
    if (vm) return { type: 'version', version: vm[1] };
    const bm = /^BuildID:\s*(\S+)/.exec(line);
    if (bm) return { type: 'build', buildId: bm[1] };
    return null;
  }

  function parseTestLine(line) {
    const m = /^Mode is:\s*"(Win|Gnome|HTML)"\.\s*Presed\s+Key_(\d+)\s*=\s*0x([0-9A-Fa-f]+)\s*\((\d+)\)(?:\s*"&([^;]*);")?/.exec(line);
    if (!m) return null;
    const key = Number(m[2]);
    if (key < 0 || key >= KEY_COUNT) return null;
    const dec = Number(m[4]);
    const hex = parseInt(m[3], 16);
    return {
      mode: m[1],
      key: key,
      code: Number.isSafeInteger(dec) ? dec : hex,
      entity: m[5] || ''
    };
  }

  function modeOutput(code, entity) {
    const c = Number.isInteger(code) ? code : 0;
    const e = String(entity == null ? '' : entity);
    const hex = c.toString(16).toUpperCase();
    return {
      win: 'Alt + 0' + String(c) + ' (keypad)',
      gnome: 'Ctrl+Shift+u ' + hex + ' Enter',
      html: e.length ? '&' + e + ';' : '&#' + String(c) + ';'
    };
  }

  function makeExport(device, date) {
    const keys = [];
    for (let i = 0; i < KEY_COUNT; i++) {
      const k = device.keys[i] || { code: 0, entity: '' };
      keys.push({ key: i, code: k.code, entity: k.entity || '' });
    }
    return {
      formatVersion: FORMAT_VERSION,
      device: { version: device.version || '', buildId: device.buildId || '' },
      exportedAt: (date instanceof Date ? date : new Date()).toISOString(),
      greenMode: device.greenWin ? 'WIN' : 'GNOME',
      keys: keys
    };
  }

  function validateImport(obj) {
    const errors = [];
    const warnings = [];
    function err(code, key, detail) { errors.push({ code: code, key: key, detail: detail || null }); }
    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) {
      err('not-object');
      return { ok: false, errors: errors, warnings: warnings, config: null };
    }
    if (obj.formatVersion !== FORMAT_VERSION) err('format-version', null, obj.formatVersion);
    if (obj.greenMode !== 'WIN' && obj.greenMode !== 'GNOME') err('green-mode');
    const keys = [];
    const seen = Object.create(null);
    if (!Array.isArray(obj.keys)) {
      err('keys-missing');
    } else {
      for (let i = 0; i < obj.keys.length; i++) {
        const raw = obj.keys[i];
        if (!raw || typeof raw !== 'object') { err('key-entry', null, i + 1); continue; }
        const key = raw.key;
        if (!Number.isInteger(key) || key < 0 || key >= KEY_COUNT) { err('key-number', null, raw.key); continue; }
        if (seen[key]) { err('duplicate-key', key); continue; }
        seen[key] = true;
        const ck = checkCode(raw.code);
        if (!ck.ok) { err('code', key, ck.error); continue; }
        if (ck.warning === 'zero') warnings.push({ code: 'zero', key: key });
        const entity = raw.entity == null ? '' : raw.entity;
        if (typeof entity !== 'string') { err('entity-type', key); continue; }
        if (/[&]/.test(entity)) { err('entity-bad-char', key); continue; }
        const ce = checkEntity(key, entity);
        if (!ce.ok) { err('entity', key, ce.error); continue; }
        keys.push({ key: key, code: raw.code, entity: entity });
      }
      if (obj.keys.length !== KEY_COUNT) err('keys-length', null, obj.keys.length);
    }
    for (let k = 0; k < KEY_COUNT; k++) if (!seen[k]) err('missing-key', k);
    if (errors.length) return { ok: false, errors: errors, warnings: warnings, config: null };
    keys.sort(function (a, b) { return a.key - b.key; });
    return {
      ok: true,
      errors: errors,
      warnings: warnings,
      config: { keys: keys, greenWin: obj.greenMode === 'WIN' }
    };
  }

  function computeImportDiff(imported, device) {
    const changes = [];
    for (let i = 0; i < KEY_COUNT; i++) {
      const imp = imported.keys[i];
      const cur = device.keys[i] || { code: 0, entity: '' };
      if (imp.code !== cur.code || imp.entity !== (cur.entity || '')) {
        changes.push({
          key: i,
          codeChanged: imp.code !== cur.code,
          codeFrom: cur.code,
          codeTo: imp.code,
          entityChanged: imp.entity !== (cur.entity || ''),
          entityFrom: cur.entity || '',
          entityTo: imp.entity
        });
      }
    }
    return {
      keys: changes,
      greenChanged: imported.greenWin !== device.greenWin,
      greenFrom: device.greenWin,
      greenTo: imported.greenWin
    };
  }

  root.UniKeyCore = {
    KEY_COUNT: KEY_COUNT,
    MAX_CODE: MAX_CODE,
    MAX_COMMAND_LENGTH: MAX_COMMAND_LENGTH,
    ENTITY_SIZE: ENTITY_SIZE,
    FORMAT_VERSION: FORMAT_VERSION,
    maxEntityLength: maxEntityLength,
    checkCode: checkCode,
    codeToString: codeToString,
    formatCode: formatCode,
    parseDecimal: parseDecimal,
    parseHex: parseHex,
    parseOneCodePoint: parseOneCodePoint,
    normalizeEntity: normalizeEntity,
    checkEntity: checkEntity,
    buildEntityIndex: buildEntityIndex,
    parseKeyLine: parseKeyLine,
    parseConfigLine: parseConfigLine,
    parseTestLine: parseTestLine,
    modeOutput: modeOutput,
    makeExport: makeExport,
    validateImport: validateImport,
    computeImportDiff: computeImportDiff
  };
})(typeof window !== 'undefined' ? window : globalThis);
