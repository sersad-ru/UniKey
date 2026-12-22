/*
 * UniKey Configurator — Web Serial UI.
 * Works with the UniKey v2.0 serial protocol (9600 8N1, text commands).
 */
(function () {
  'use strict';

  const C = window.UniKeyCore;
  const LANG = document.documentElement.lang === 'ru' ? 'ru' : 'en';

  const T = {
    en: {
      unsupported: 'Web Serial API is not available in this browser. Use a desktop Chrome, Edge or Firefox (151+) over HTTPS or localhost.',
      disconnected: 'Disconnected',
      connecting: 'Connecting…',
      connected: 'Connected',
      bannerConnected: 'Connected to {device}.',
      bannerDisconnected: 'Device disconnected.',
      bannerReset: 'Reset to defaults.',
      bannerApplied: 'Applied {count} key(s).',
      bannerAppliedPartial: 'Applied {ok} key(s); stopped at {key}: {error}',
      bannerImport: 'Configuration imported: {count} key(s) and mode updated.',
      bannerExportNoDrafts: 'Configuration exported.',
      bannerExportWithDrafts: 'Configuration exported from the device. {count} draft key(s) were not applied and are not included.',
      confirmTitleReset: 'Reset to defaults?',
      confirmBodyReset: 'All 16 keys, HTML entities and the green light mode will be reset to factory defaults and saved to the device. Unsaved drafts will be discarded.',
      confirmReset: 'Reset',
      confirmNoReset: 'Do not reset',
      confirmCancel: 'Cancel',
      confirmTitleApplyAll: 'Apply all changes?',
      confirmBodyApplyAll: 'The following key(s) will be written to the device:',
      confirmTitleCommand: 'Send command?',
      confirmBodyCommand: 'This command changes device settings immediately: {cmd}',
      confirmTitleImport: 'Import configuration?',
      confirmBodyImport: 'The following differences from the current device configuration will be applied:',
      confirmImport: 'Import',
      confirmSend: 'Send',
      confirmTitleExport: 'Export configuration?',
      confirmBodyExport: 'There are {count} unsaved draft key(s). Export always reads the current device configuration, so drafts are not included.',
      confirmExport: 'Export device configuration',
      noChanges: 'No changes to apply.',
      noConnection: 'Not connected.',
      keyLabel: 'Key_{n}',
      applyKey: 'Apply key',
      revertKey: 'Revert key',
      draftCount: '{count} unsaved key(s)',
      draftCountOne: '1 unsaved key',
      keyTitle: 'Key_{n}',
      charEmpty: '',
      charMultiple: 'Enter or paste exactly one character.',
      charOk: 'Recognized: {char} ({code})',
      codeZero: 'Code 0 is a NUL character; the device will send it, but most systems ignore it.',
      codeOk: 'Symbol: {char}',
      codeError: 'Invalid code: {error}',
      decFormat: 'Enter a decimal number.',
      hexFormat: 'Enter a hexadecimal number (e.g. 0xA9 or A9).',
      errOutOfRange: 'Code is outside the range 0..10FFFF.',
      errSurrogate: 'Surrogate codes D800..DFFF are not valid characters.',
      errNotInteger: 'Code must be an integer.',
      entityTooLong: 'Entity is too long: maximum {max} characters for Key_{n}.',
      entityBadChar: 'Entity must not contain spaces or special characters.',
      entityFound: 'Matched entity: &{name}; → {char} (code {code}).',
      entityFoundMulti: 'Entity &{name}; consists of several code points; no single code can be substituted.',
      entityNotFound: 'No entity named "{name}" was found.',
      entityKnown: 'Known entities for this code: {names}',
      entityNone: 'No known entity for this code.',
      entityEmpty: 'Entity is empty; the device will send a numeric code in HTML mode.',
      previewWin: 'Windows',
      previewGnome: 'Gnome',
      previewHtml: 'HTML',
      noChar: '(none)',
      logsCleared: 'Log cleared.',
      testOn: 'Test mode ON. Key presses are shown below and are not sent to the OS.',
      testOff: 'Test mode OFF.',
      testPress: 'Pressed Key_{n}: {char} — {code} (dec {dec}), mode {mode}',
      testModeLabel: 'Test mode: {state}',
      on: 'ON',
      off: 'OFF',
      pasteFailed: 'Clipboard access was denied. Use Ctrl+V in the character field instead.',
      pasteMultiple: 'Clipboard contains several characters; paste exactly one.',
      pasteEmpty: 'Clipboard is empty.',
      confirmTitleImportErrors: 'Import failed',
      importErrors: 'The file cannot be imported:',
      importWarnings: 'Warnings:',
      invalidJson: 'The file is not valid JSON.',
      noDeviceInfo: 'UniKey v2.0',
      exportName: 'unikey-config',
      applyFailed: 'Apply failed: {error}',
      selectKey: 'Select a key in the keypad.',
      importGreenWin: 'WIN',
      importGreenGnome: 'GNOME',
      resetDraft: 'Revert key',
      unsavedDiscard: 'Import will discard unsaved drafts.',
      warningDraftDiscard: 'Unsaved draft changes will be discarded by the import.',
      zeroWarning: 'Code 0 (NUL)',
      importedHeader: 'Key_{n}: {from} → {to}',
      greenHeader: 'Green light mode: {from} → {to}',
      applyAllBtn: 'Apply all',
      applyAllTitle: 'Apply all changes',
      alreadyApplied: 'All changes are already applied.'
    },
    ru: {
      unsupported: 'Web Serial API недоступен в этом браузере. Используйте настольный Chrome, Edge или Firefox (151+) по HTTPS или на localhost.',
      disconnected: 'Отключено',
      connecting: 'Подключение…',
      connected: 'Подключено',
      bannerConnected: 'Подключено к {device}.',
      bannerDisconnected: 'Устройство отключено.',
      bannerReset: 'Сброс к настройкам по умолчанию выполнен.',
      bannerApplied: 'Применено клавиш: {count}.',
      bannerAppliedPartial: 'Применено клавиш: {ok}; остановлено на {key}: {error}',
      bannerImport: 'Конфигурация импортирована: обновлено клавиш: {count}, режим: {mode}.',
      bannerExportNoDrafts: 'Конфигурация экспортирована.',
      bannerExportWithDrafts: 'Конфигурация экспортирована из устройства. Неприменённых черновиков: {count}; они не попали в файл.',
      confirmTitleReset: 'Сбросить к настройкам по умолчанию?',
      confirmBodyReset: 'Все 16 клавиш, HTML-мнемоники и режим зелёного индикатора будут сброшены к заводским значениям и сохранены в устройстве. Неприменённые черновики будут потеряны.',
      confirmReset: 'Сброс',
      confirmNoReset: 'Не сбрасывать',
      confirmCancel: 'Отмена',
      confirmTitleApplyAll: 'Применить все изменения?',
      confirmBodyApplyAll: 'В устройство будут записаны следующие клавиши:',
      confirmTitleCommand: 'Отправить команду?',
      confirmBodyCommand: 'Эта команда сразу изменит настройки устройства: {cmd}',
      confirmTitleImport: 'Импортировать конфигурацию?',
      confirmBodyImport: 'Будут применены следующие отличия от текущей конфигурации устройства:',
      confirmImport: 'Импортировать',
      confirmSend: 'Отправить',
      confirmTitleExport: 'Экспортировать конфигурацию?',
      confirmBodyExport: 'Есть неприменённых черновиков: {count}. Экспорт всегда читает текущую конфигурацию устройства, поэтому черновики в файл не попадут.',
      confirmExport: 'Экспортировать конфигурацию устройства',
      noChanges: 'Нет изменений для применения.',
      noConnection: 'Нет подключения.',
      keyLabel: 'Key_{n}',
      applyKey: 'Применить клавишу',
      revertKey: 'Отменить изменения',
      draftCount: 'Несохранённых клавиш: {count}',
      draftCountOne: '1 несохранённая клавиша',
      keyTitle: 'Key_{n}',
      charEmpty: '',
      charMultiple: 'Введите или вставьте ровно один символ.',
      charOk: 'Распознано: {char} ({code})',
      codeZero: 'Код 0 — символ NUL; устройство его отправит, но большинство систем его игнорируют.',
      codeOk: 'Символ: {char}',
      codeError: 'Некорректный код: {error}',
      decFormat: 'Введите десятичное число.',
      hexFormat: 'Введите шестнадцатеричное число (например, 0xA9 или A9).',
      errOutOfRange: 'Код вне диапазона 0..10FFFF.',
      errSurrogate: 'Суррогатные коды D800..DFFF не являются допустимыми символами.',
      errNotInteger: 'Код должен быть целым числом.',
      entityTooLong: 'Мнемоника слишком длинная: максимум {max} символов для Key_{n}.',
      entityBadChar: 'Мнемоника не должна содержать пробелы и специальные символы.',
      entityFound: 'Найдена мнемоника: &{name}; → {char} (код {code}).',
      entityFoundMulti: 'Мнемоника &{name}; состоит из нескольких кодовых точек; один код подставить нельзя.',
      entityNotFound: 'Мнемоника "{name}" не найдена.',
      entityKnown: 'Известные мнемоники для этого кода: {names}',
      entityNone: 'Для этого кода известных мнемоник нет.',
      entityEmpty: 'Мнемоника пуста; в HTML-режиме устройство отправит числовой код.',
      previewWin: 'Windows',
      previewGnome: 'Gnome',
      previewHtml: 'HTML',
      noChar: '(нет)',
      logsCleared: 'Журнал очищен.',
      testOn: 'Тестовый режим ВКЛЮЧЁН. Нажатия клавиш показываются ниже и не отправляются в ОС.',
      testOff: 'Тестовый режим ВЫКЛЮЧЕН.',
      testPress: 'Нажата Key_{n}: {char} — {code} (dec {dec}), режим {mode}',
      testModeLabel: 'Тестовый режим: {state}',
      on: 'ВКЛ',
      off: 'ВЫКЛ',
      pasteFailed: 'Доступ к буферу обмена запрещён. Используйте Ctrl+V в поле символа.',
      pasteMultiple: 'В буфере обмена несколько символов; вставьте ровно один.',
      pasteEmpty: 'Буфер обмена пуст.',
      confirmTitleImportErrors: 'Ошибка импорта',
      importErrors: 'Файл нельзя импортировать:',
      importWarnings: 'Предупреждения:',
      invalidJson: 'Файл не является корректным JSON.',
      noDeviceInfo: 'UniKey v2.0',
      exportName: 'unikey-config',
      applyFailed: 'Ошибка применения: {error}',
      selectKey: 'Выберите клавишу в сетке.',
      importGreenWin: 'WIN',
      importGreenGnome: 'GNOME',
      resetDraft: 'Отменить изменения',
      unsavedDiscard: 'Импорт сбросит неприменённые черновики.',
      warningDraftDiscard: 'Неприменённые черновики будут сброшены при импорте.',
      zeroWarning: 'Код 0 (NUL)',
      importedHeader: 'Key_{n}: {from} → {to}',
      greenHeader: 'Режим зелёного индикатора: {from} → {to}',
      applyAllBtn: 'Применить все',
      applyAllTitle: 'Применить все изменения',
      alreadyApplied: 'Все изменения уже применены.'
    }
  };

  function t(key, params) {
    let s = (T[LANG] && T[LANG][key]) || T.en[key] || key;
    if (params) {
      for (const k in params) {
        if (Object.prototype.hasOwnProperty.call(params, k)) {
          s = s.replace(new RegExp('\\{' + k + '\\}', 'g'), String(params[k]));
        }
      }
    }
    return s;
  }

  const $ = function (id) { return document.getElementById(id); };

  const els = {
    statusPill: $('statusPill'),
    statusText: $('statusText'),
    connectBtn: $('connectBtn'),
    disconnectBtn: $('disconnectBtn'),
    refreshBtn: $('refreshBtn'),
    deviceInfo: $('deviceInfo'),
    greenButtons: Array.prototype.slice.call(document.querySelectorAll('.segmented button[data-green]')),
    testModeBtn: $('testModeBtn'),
    testReadout: $('testReadout'),
    resetBtn: $('resetBtn'),
    exportBtn: $('exportBtn'),
    exportFilename: $('exportFilename'),
    importBtn: $('importBtn'),
    importFile: $('importFile'),
    messageBox: $('messageBox'),
    bannerFlash: $('bannerFlash'),
    unsupportedFlash: $('unsupportedFlash'),
    keypad: $('keypad'),
    keypadHint: $('keypadHint'),
    editorEmpty: $('editorEmpty'),
    editorForm: $('editorForm'),
    keyTitle: $('keyTitle'),
    charInput: $('charInput'),
    pasteBtn: $('pasteBtn'),
    charMessage: $('charMessage'),
    codeDec: $('codeDec'),
    codeDecMessage: $('codeDecMessage'),
    codeHex: $('codeHex'),
    codeHexMessage: $('codeHexMessage'),
    codeMessage: $('codeMessage'),
    entityInput: $('entityInput'),
    entitySuggestions: $('entitySuggestions'),
    entityMessage: $('entityMessage'),
    entityChips: $('entityChips'),
    preview: $('preview'),
    unicodeLink: $('unicodeLink'),
    resetDraftBtn: $('resetDraftBtn'),
    applyKeyBtn: $('applyKeyBtn'),
    terminalLog: $('terminalLog'),
    terminalForm: $('terminalForm'),
    terminalInput: $('terminalInput'),
    terminalSendBtn: $('terminalSendBtn'),
    clearLogBtn: $('clearLogBtn'),
    themeToggle: $('themeToggle'),
    applyAllBtn: $('applyAllBtn'),
    draftIndicator: $('draftIndicator'),
    modal: $('confirmModal'),
    modalTitle: $('modalTitle'),
    modalBody: $('modalBody'),
    modalActions: $('modalActions')
  };

  const state = {
    supported: !!(navigator.serial && navigator.serial.requestPort),
    port: null,
    reader: null,
    writer: null,
    readLoopActive: false,
    readLoopPromise: null,
    closing: false,
    connected: false,
    connecting: false,
    device: null, // { version, buildId, greenWin, testMode, keys: [{code, entity}] }
    drafts: {}, // key -> { code, entity }
    selectedKey: null,
    editorCode: null,
    editorCodeValid: true,
    editorEntity: '',
    entityIndex: null,
    busy: false,
    exportNameAuto: true,
    pending: [],
    lineBuffer: '',
    decoder: null,
    testPressedKey: null,
    testLast: null,
    testReadoutTimer: null,
    commandHistory: [],
    historyIndex: -1,
    logEntries: []
  };

  /* ---------- Logging ---------- */
  function nowTime() {
    const d = new Date();
    function p(n) { return String(n).padStart(2, '0'); }
    return p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds());
  }

  function addLog(dir, text) {
    state.logEntries.push({ dir: dir, text: text, time: nowTime() });
    if (state.logEntries.length > 1000) state.logEntries.shift();
    const line = document.createElement('span');
    line.className = 'log-line log-' + dir;
    const time = document.createElement('span');
    time.className = 'log-time';
    time.textContent = '[' + nowTime() + ']';
    const marker = document.createElement('span');
    marker.className = 'log-dir';
    marker.textContent = dir === 'tx' ? 'TX' : dir === 'rx' ? 'RX' : dir === 'error' ? 'ERR' : 'INFO';
    line.appendChild(time);
    line.appendChild(marker);
    line.appendChild(document.createTextNode(text));
    els.terminalLog.appendChild(line);
    els.terminalLog.scrollTop = els.terminalLog.scrollHeight;
  }

  function logTx(text) { addLog('tx', text); }
  function logRx(text) { addLog('rx', text); }
  function logInfo(text) { addLog('info', text); }
  function logError(text) { addLog('error', text); }

  /* ---------- Banner / message ---------- */
  function setBanner(text, kind) {
    if (!text) {
      els.bannerFlash.hidden = true;
      els.bannerFlash.textContent = '';
      els.bannerFlash.className = 'flash';
      return;
    }
    els.bannerFlash.hidden = false;
    els.bannerFlash.textContent = text;
    els.bannerFlash.className = 'flash' + (kind ? ' flash-' + kind : '');
  }

  function setMessage(text) {
    if (!text) {
      els.messageBox.hidden = true;
      els.messageBox.textContent = '';
      return;
    }
    els.messageBox.hidden = false;
    els.messageBox.textContent = text;
  }

  /* ---------- Modal ---------- */
  function confirmDialog(title, body, buttons) {
    return new Promise(function (resolve) {
      let settled = false;
      function finish(value) {
        if (settled) return;
        settled = true;
        els.modal.removeEventListener('close', onClose);
        if (els.modal.open) {
          if (typeof els.modal.close === 'function') els.modal.close();
          else els.modal.removeAttribute('open');
        }
        resolve(value);
      }
      function onClose() {
        if (!settled) {
          settled = true;
          els.modal.removeEventListener('close', onClose);
          resolve('cancel');
        }
      }
      els.modalTitle.textContent = title;
      els.modalBody.textContent = '';
      if (typeof body === 'string') {
        const p = document.createElement('p');
        p.textContent = body;
        els.modalBody.appendChild(p);
      } else if (body) {
        els.modalBody.appendChild(body);
      }
      els.modalActions.textContent = '';
      buttons.forEach(function (b) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn' + (b.primary ? ' btn-primary' : '') + (b.danger ? ' btn-danger' : '');
        btn.textContent = b.label;
        btn.addEventListener('click', function () { finish(b.value); });
        els.modalActions.appendChild(btn);
      });
      els.modal.addEventListener('close', onClose);
      if (typeof els.modal.showModal === 'function') {
        if (els.modal.open) els.modal.close();
        els.modal.showModal();
      } else {
        els.modal.setAttribute('open', '');
      }
    });
  }

  /* ---------- Serial helpers ---------- */
  function serialWrite(text) {
    if (!state.writer) throw new Error(t('noConnection'));
    const data = text + '\r\n';
    logTx(text);
    return state.writer.write(new TextEncoder().encode(data));
  }

  function delay(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  function dispatchLine(line) {
    if (!line.length) return;
    logRx(line);
    // Test-mode press line: update UI live
    const tp = C.parseTestLine(line);
    if (tp) {
      handleTestPress(tp);
      return;
    }
    if (state.queryCollector) {
      const collector = state.queryCollector;
      collector(line);
      return;
    }
    // Resolve pending waiters based on line type
    const cfg = C.parseConfigLine(line);
    for (let i = 0; i < state.pending.length; i++) {
      const w = state.pending[i];
      let done = false;
      if (w.cmd === '?' && (cfg || /^Use "h"/.test(line))) done = true;
      if (w.cmd === 'h' && /^--- --- ---/.test(line)) done = true;
      if (w.cmd === 'l' && /^└/.test(line)) done = true;
      if (w.cmd === 'g' && /^Config saved\./.test(line)) done = true;
      if (w.cmd === 't' && /^Test mode:/.test(line)) done = true;
      if (w.cmd === '&F' && /^Reset to defaults\./.test(line)) done = true;
      if (/^Config saved\./.test(line)) done = true;
      if (/^\*\*\* Error/.test(line)) done = true;
      if (done) {
        clearTimeout(w.timer);
        state.pending.splice(i, 1);
        w.resolve(line);
        break;
      }
    }
  }

  async function readLoop(port, reader) {
    state.readLoopActive = true;
    try {
      while (state.port === port && state.reader === reader && port.readable) {
        let result;
        try {
          result = await reader.read();
        } catch (err) {
          if (!state.closing && state.port === port) {
            logError('Read error: ' + err.message);
          }
          break;
        }
        if (result.done) break;
        if (result.value) {
          const chunk = state.decoder.decode(result.value, { stream: true });
          state.lineBuffer += chunk;
          let idx;
          while ((idx = state.lineBuffer.indexOf('\n')) >= 0) {
            const line = state.lineBuffer.slice(0, idx).replace(/\r$/, '');
            state.lineBuffer = state.lineBuffer.slice(idx + 1);
            dispatchLine(line);
          }
        }
      }
    } finally {
      state.readLoopActive = false;
      try { reader.releaseLock(); } catch (e) {}
      if (!state.closing && state.port === port && state.connected) {
        handleDisconnect(t('bannerDisconnected'));
      }
    }
  }

  async function connect() {
    if (!state.supported || state.connecting || state.connected || state.port) return;
    setMessage('');
    setBanner('');
    state.connecting = true;
    state.closing = false;
    state.queryBusy = false;
    state.queryCollector = null;
    state.pending = [];
    state.lastQuery = null;
    renderStatus();
    let port = null;
    try {
      port = await navigator.serial.requestPort();
      state.port = port;
      await port.open({ baudRate: 9600, dataBits: 8, stopBits: 1, parity: 'none', flowControl: 'none' });
      // Chrome leaves DTR/RTS lowered after port.close() and does not raise them on port.open();
      // the Arduino Micro stops responding on a reopened port until DTR/RTS are asserted again.
      try {
        if (typeof port.setSignals === 'function') {
          await port.setSignals({ dataTerminalReady: true, requestToSend: true });
        }
      } catch (e) {
        // Some platforms/ports do not support changing modem signals.
      }
      state.writer = port.writable.getWriter();
      const reader = port.readable.getReader();
      state.reader = reader;
      state.lineBuffer = '';
      state.decoder = new TextDecoder();
      state.connected = true;
      state.connecting = false;
      state.device = null;
      state.lastQuery = null;
      state.drafts = {};
      state.selectedKey = null;
      renderAll();
      state.readLoopPromise = readLoop(port, reader);
      addLog('info', 'Port opened (9600 8N1).');
      // Handshake: wait for the boot banner and send '?' until we get a valid config.
      await handshake();
    } catch (err) {
      state.connecting = false;
      state.connected = false;
      state.closing = true;
      if (state.reader) { try { await state.reader.cancel(); } catch (e) {} }
      if (state.readLoopPromise) { try { await state.readLoopPromise; } catch (e) {} }
      try { if (state.reader) state.reader.releaseLock(); } catch (e) {}
      try { if (state.writer) state.writer.releaseLock(); } catch (e) {}
      try { if (port) await port.close(); } catch (e) {}
      state.reader = null; state.writer = null; state.port = null; state.readLoopPromise = null;
      state.queryCollector = null; state.queryBusy = false; state.closing = false;
      renderStatus();
      if (err && err.name === 'NotFoundError') {
        setMessage(LANG === 'ru' ? 'Порт не выбран.' : 'No port selected.');
      } else {
        setMessage((LANG === 'ru' ? 'Ошибка подключения: ' : 'Connection error: ') + (err && err.message ? err.message : err));
      }
      logError((LANG === 'ru' ? 'Ошибка подключения: ' : 'Connection error: ') + (err && err.message ? err.message : err));
    }
  }

  async function handshake() {
    // The Arduino resets on port open and prints a boot banner. Ask '?' a few times until valid config appears.
    for (let attempt = 0; attempt < 5; attempt++) {
      await delay(attempt === 0 ? 400 : 700);
      try {
        const info = await queryConfig();
        if (info) {
          state.device = info;
          addLog('info', 'Device synchronized: ' + (info.version || 'UniKey') + (info.buildId ? ' (' + info.buildId + ')' : ''));
          setBanner(t('bannerConnected', { device: 'UniKey ' + (info.version || 'v2.0') }), '');
          renderAll();
          return;
        }
      } catch (e) {
        // retry
      }
    }
    logError(LANG === 'ru' ? 'Не удалось синхронизироваться с устройством.' : 'Failed to synchronize with the device.');
    setMessage(LANG === 'ru' ? 'Не удалось синхронизироваться с устройством.' : 'Failed to synchronize with the device.');
    await disconnect(true);
  }

  async function queryConfig() {
    if (state.queryBusy) return state.lastQuery || null;
    state.queryBusy = true;
    const lines = [];
    let done = false;
    let resolveCollector;
    const collectorPromise = new Promise(function (resolve) { resolveCollector = resolve; });
    const timer = setTimeout(function () {
      if (!done) {
        done = true;
        state.queryCollector = null;
        resolveCollector();
      }
    }, 2500);
    state.queryCollector = function (line) {
      lines.push(line);
      const info = C.parseConfigLine(line);
      if ((info && info.type === 'test') || /^Use "h"/.test(line) || /^\*\*\* Error/.test(line)) {
        if (!done) {
          done = true;
          state.queryCollector = null;
          clearTimeout(timer);
          resolveCollector();
        }
      }
    };
    try {
      await delay(200);
      await serialWrite('?');
    } catch (err) {
      clearTimeout(timer);
      state.queryCollector = null;
      state.queryBusy = false;
      throw err;
    }
    await collectorPromise;
    state.queryBusy = false;
    if (!lines.length) return null;
    const info = { version: '', buildId: '', greenWin: true, testMode: false, keys: [] };
    const keyMap = {};
    lines.forEach(function (line) {
      const parsed = C.parseConfigLine(line);
      if (!parsed) return;
      if (parsed.type === 'key') {
        keyMap[parsed.key] = { code: parsed.code, entity: parsed.entity };
      } else if (parsed.type === 'green') {
        info.greenWin = parsed.greenWin;
      } else if (parsed.type === 'test') {
        info.testMode = parsed.testMode;
      } else if (parsed.type === 'version') {
        info.version = parsed.version;
      } else if (parsed.type === 'build') {
        info.buildId = parsed.buildId;
      }
    });
    if (Object.keys(keyMap).length !== 16) return null;
    for (let i = 0; i < 16; i++) {
      if (!keyMap[i]) return null;
      info.keys[i] = keyMap[i];
    }
    state.lastQuery = info;
    return info;
  }

  async function refreshFromDevice(silent) {
    if (!state.connected) return;
    try {
      const info = await queryConfig();
      if (info) {
        state.device = info;
        for (const dk in state.drafts) {
          if (Object.prototype.hasOwnProperty.call(state.drafts, dk)) {
            if (!isDraftKey(dk)) delete state.drafts[dk];
          }
        }
        renderAll();
        if (!silent) logInfo(LANG === 'ru' ? 'Конфигурация обновлена из устройства.' : 'Configuration refreshed from device.');
      }
    } catch (err) {
      logError(err.message);
      setMessage(err.message);
    }
  }

  async function disconnect(silent) {
    if (!state.connected && !state.port) return;
    state.closing = true;
    state.connecting = false;
    state.connected = false;
    renderStatus();
    try {
      // Try to leave test mode before closing so the keyboard types normally again.
      if (state.device && state.device.testMode && state.writer) {
        try {
          await serialWrite('t');
          await delay(250);
        } catch (e) {}
      }
    } catch (e) {}
    const port = state.port;
    const reader = state.reader;
    const writer = state.writer;
    const loop = state.readLoopPromise;
    state.queryCollector = null;
    state.queryBusy = false;
    state.pending.forEach(function (w) { clearTimeout(w.timer); });
    state.pending = [];
    if (reader) { try { await reader.cancel(); } catch (e) {} }
    if (loop) { try { await loop; } catch (e) {} }
    if (writer) { try { writer.releaseLock(); } catch (e) { logError('Writer unlock error: ' + e.message); } }
    if (port) {
      try {
        await port.close();
      } catch (e) {
        logError('Port close error: ' + e.message);
      }
    }
    state.reader = null;
    state.writer = null;
    state.port = null;
    state.readLoopPromise = null;
    state.closing = false;
    if (!silent) logInfo(LANG === 'ru' ? 'Порт закрыт.' : 'Port closed.');
    setBanner(t('bannerDisconnected'), '');
    renderAll();
  }

  function handleDisconnect(message) {
    if (!state.port && !state.connected) return;
    const port = state.port;
    const reader = state.reader;
    const writer = state.writer;
    state.connected = false;
    state.connecting = false;
    state.closing = true;
    state.reader = null; state.writer = null; state.port = null; state.readLoopPromise = null;
    state.queryCollector = null;
    state.queryBusy = false;
    state.pending.forEach(function (w) { clearTimeout(w.timer); });
    state.pending = [];
    (async function cleanup() {
      try { if (reader) await reader.cancel(); } catch (e) {}
      await delay(50);
      try { if (reader) reader.releaseLock(); } catch (e) {}
      try { if (writer) writer.releaseLock(); } catch (e) {}
      try { if (port) await port.close(); } catch (e) {}
      state.closing = false;
    })();
    logError(message);
    setBanner(message, 'error');
    renderAll();
  }

  /* ---------- Test mode ---------- */
  function handleTestPress(tp) {
    state.testPressedKey = tp.key;
    state.testLast = tp;
    renderKeypad();
    const ch = C.codeToString(tp.code);
    els.testReadout.textContent = t('testPress', {
      n: tp.key,
      char: ch,
      code: C.formatCode(tp.code),
      dec: tp.code,
      mode: tp.mode
    });
    clearTimeout(state.testReadoutTimer);
    state.testReadoutTimer = setTimeout(function () {
      state.testPressedKey = null;
      renderKeypad();
    }, 600);
  }

  async function toggleTestMode() {
    if (!state.connected || state.busy) return;
    state.busy = true;
    try {
      await serialWrite('t');
      await delay(450);
      const info = await queryConfig();
      if (info) {
        state.device.testMode = info.testMode;
        state.device.greenWin = info.greenWin;
        state.device.version = info.version || state.device.version;
        state.device.buildId = info.buildId || state.device.buildId;
        // Keep keys as is? Refresh them too to reflect device truth.
        state.device.keys = info.keys;
      }
      if (state.device.testMode) logInfo(t('testOn'));
      else { logInfo(t('testOff')); state.testPressedKey = null; }
    } catch (err) {
      logError(err.message);
      setMessage(err.message);
    }
    state.busy = false;
    renderAll();
  }

  /* ---------- Device settings ---------- */
  async function setGreenMode(win) {
    if (!state.connected || !state.device || state.busy) return;
    if (state.device.greenWin === win) return;
    state.busy = true;
    try {
      await serialWrite('g');
      await delay(450);
      const info = await queryConfig();
      if (info) {
        state.device.greenWin = info.greenWin;
        state.device.keys = info.keys;
        state.device.testMode = info.testMode;
      }
      logInfo(LANG === 'ru' ? 'Режим зелёного индикатора: ' + (state.device.greenWin ? 'WIN' : 'GNOME') : 'Green light mode: ' + (state.device.greenWin ? 'WIN' : 'GNOME'));
    } catch (err) {
      logError(err.message);
      setMessage(err.message);
    }
    state.busy = false;
    renderAll();
  }

  async function resetToDefaults() {
    if (!state.connected || state.busy) return;
    const answer = await confirmDialog(t('confirmTitleReset'), t('confirmBodyReset'), [
      { label: t('confirmReset'), value: 'reset', danger: true },
      { label: t('confirmNoReset'), value: 'cancel' }
    ]);
    if (answer !== 'reset') return;
    state.busy = true;
    try {
      await serialWrite('&F');
      await delay(600);
      const info = await queryConfig();
      if (info) state.device = info;
      state.drafts = {};
      state.selectedKey = null;
      logInfo(t('bannerReset'));
      setBanner(t('bannerReset'), '');
    } catch (err) {
      logError(err.message);
      setMessage(err.message);
    }
    state.busy = false;
    renderAll();
  }

  /* ---------- Drafts & apply ---------- */
  function currentKeyDraft(key) {
    if (state.drafts[key]) return state.drafts[key];
    const base = state.device ? state.device.keys[key] : { code: 0, entity: '' };
    return { code: base.code, entity: base.entity || '' };
  }

  function isDraftKey(key) {
    if (!state.drafts[key]) return false;
    if (!state.device) return false;
    const base = state.device.keys[key];
    return state.drafts[key].code !== base.code || (state.drafts[key].entity || '') !== (base.entity || '');
  }

  function draftCount() {
    let n = 0;
    for (let i = 0; i < 16; i++) if (isDraftKey(i)) n++;
    return n;
  }

  function setDraft(key, code, entity) {
    const base = state.device ? state.device.keys[key] : { code: 0, entity: '' };
    if (code === base.code && (entity || '') === (base.entity || '')) {
      delete state.drafts[key];
    } else {
      state.drafts[key] = { code: code, entity: entity || '' };
    }
    renderHeader();
    renderKeypad();
  }

  async function applyKeys(keys) {
    if (!state.connected || !state.device || !keys.length) return;
    if (state.busy) return;
    state.busy = true;
    let applied = 0;
    try {
      for (let i = 0; i < keys.length; i++) {
        const key = keys[i];
        const draft = currentKeyDraft(key);
        const base = state.device.keys[key];
        const cmd = 'k' + key + '=' + draft.code;
        await serialWrite(cmd);
        await delay(450);
        if ((draft.entity || '') !== (base.entity || '')) {
          await serialWrite('e' + key + '=' + (draft.entity || ''));
          await delay(450);
        }
        state.device.keys[key] = { code: draft.code, entity: draft.entity || '' };
        delete state.drafts[key];
        applied++;
      }
      const info = await queryConfig();
      if (info) state.device = info;
      logInfo(t('bannerApplied', { count: applied }));
      setBanner(t('bannerApplied', { count: applied }), '');
    } catch (err) {
      logError(err.message);
      setBanner(t('bannerAppliedPartial', { ok: applied, key: 'Key_' + keys[applied], error: err.message }), 'error');
    }
    state.busy = false;
    renderAll();
  }

  async function applySelectedKey() {
    if (!state.connected || state.selectedKey === null) return;
    if (!validateEditor()) return;
    await applyKeys([state.selectedKey]);
    syncEditorFromKey();
  }

  async function applyAll() {
    if (!state.connected || state.busy) return;
    const keys = [];
    for (let i = 0; i < 16; i++) if (isDraftKey(i)) keys.push(i);
    if (!keys.length) {
      setBanner(t('noChanges'), '');
      return;
    }
    // Validate every draft before sending
    for (let j = 0; j < keys.length; j++) {
      const k = keys[j];
      const d = state.drafts[k];
      const ck = C.checkCode(d.code);
      if (!ck.ok) { setMessage('Key_' + k + ': ' + codeErrorText(ck.error)); return; }
      const ce = C.checkEntity(k, d.entity || '');
      if (!ce.ok) { setMessage('Key_' + k + ': ' + entityErrorText(ce, k)); return; }
    }
    const list = document.createElement('ul');
    list.className = 'diff-list';
    keys.forEach(function (k) {
      const d = state.drafts[k];
      const base = state.device.keys[k];
      const li = document.createElement('li');
      li.textContent = 'Key_' + k + ': ' + base.code + ' "' + (base.entity || '') + '" → ' + d.code + ' "' + (d.entity || '') + '"';
      list.appendChild(li);
    });
    const body = document.createElement('div');
    const p = document.createElement('p');
    p.textContent = t('confirmBodyApplyAll');
    body.appendChild(p);
    body.appendChild(list);
    const answer = await confirmDialog(t('confirmTitleApplyAll'), body, [
      { label: t('confirmCancel'), value: 'cancel' },
      { label: t('applyAllBtn'), value: 'apply', primary: true }
    ]);
    if (answer !== 'apply') return;
    await applyKeys(keys);
    syncEditorFromKey();
  }

  /* ---------- Editor ---------- */
  function codeErrorText(err) {
    if (err === 'out-of-range') return t('errOutOfRange');
    if (err === 'surrogate') return t('errSurrogate');
    if (err === 'not-integer') return t('errNotInteger');
    return err;
  }

  function entityErrorText(ce, key) {
    if (ce.error === 'too-long') return t('entityTooLong', { max: ce.max, n: key });
    if (ce.error === 'bad-char') return t('entityBadChar');
    return ce.error;
  }

  function setCharMessage(text, cls) {
    els.charMessage.textContent = text || '';
    els.charMessage.className = 'field-message' + (cls ? ' is-' + cls : '');
  }
  function setCodeMessage(el, text, cls) {
    el.textContent = text || '';
    el.className = 'field-message' + (cls ? ' is-' + cls : '');
  }
  function setEntityMessage(text, cls) {
    els.entityMessage.textContent = text || '';
    els.entityMessage.className = 'entity-info' + (cls ? ' is-' + cls : '');
  }

  function syncEditorFromKey() {
    if (state.selectedKey === null || !state.device) {
      els.editorForm.hidden = true;
      els.editorEmpty.hidden = false;
      els.keyTitle.textContent = '';
      return;
    }
    els.editorEmpty.hidden = true;
    els.editorForm.hidden = false;
    const key = state.selectedKey;
    els.keyTitle.textContent = t('keyTitle', { n: key });
    const draft = currentKeyDraft(key);
    state.editorCode = draft.code;
    state.editorCodeValid = C.checkCode(draft.code).ok;
    state.editorEntity = draft.entity || '';
    els.codeDec.value = String(draft.code);
    els.codeHex.value = '0x' + draft.code.toString(16).toUpperCase();
    els.charInput.value = C.codeToString(draft.code);
    els.entityInput.value = state.editorEntity;
    setCharMessage('');
    setCodeMessage(els.codeDecMessage, '');
    setCodeMessage(els.codeHexMessage, '');
    setCodeMessage(els.codeMessage, '');
    updateEditorPreview();
    updateEntityHints();
    renderKeypad();
    els.applyKeyBtn.disabled = !state.connected || state.busy;
    els.resetDraftBtn.disabled = state.busy;
  }

  function validateEditor() {
    if (state.selectedKey === null) return false;
    if (!state.editorCodeValid) return false;
    const ce = C.checkEntity(state.selectedKey, state.editorEntity);
    if (!ce.ok) {
      setEntityMessage(entityErrorText(ce, state.selectedKey), '');
      return false;
    }
    return true;
  }

  function updateEditorPreview() {
    if (state.selectedKey === null) return;
    const code = state.editorCode;
    const entity = state.editorEntity;
    const ch = C.codeToString(code);
    const out = C.modeOutput(code, entity);
    els.preview.textContent = '';
    function row(label, value) {
      const div = document.createElement('div');
      div.className = 'preview-row';
      const l = document.createElement('span');
      l.className = 'preview-label';
      l.textContent = label;
      const c = document.createElement('code');
      c.textContent = value;
      div.appendChild(l);
      div.appendChild(c);
      els.preview.appendChild(div);
    }
    row(t('previewWin'), out.win);
    row(t('previewGnome'), out.gnome);
    row(t('previewHtml'), out.html);
    els.unicodeLink.href = (Number.isInteger(code) && code >= 0 && code <= C.MAX_CODE)
      ? 'https://www.compart.com/en/unicode/U+' + code.toString(16).toUpperCase().padStart(4, '0')
      : 'https://www.unicode.org/charts/';
  }

  function updateEntityHints() {
    if (state.selectedKey === null) return;
    const key = state.selectedKey;
    const code = state.editorCode;
    const entity = state.editorEntity;
    const idx = state.entityIndex;
    let chips = [];
    if (idx && code >= 0) {
      chips = idx.lookupCode(code);
    }
    els.entityChips.textContent = '';
    if (chips.length) {
      chips.slice(0, 12).forEach(function (name) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'chip';
        b.textContent = '&' + name + ';';
        b.title = LANG === 'ru' ? 'Подставить мнемонику' : 'Use this entity';
        b.addEventListener('click', function () {
          els.entityInput.value = name;
          onEntityInput();
          els.entitySuggestions.hidden = true;
        });
        els.entityChips.appendChild(b);
      });
      if (!entity) setEntityMessage(t('entityKnown', { names: chips.slice(0, 8).join(', ') }), 'muted');
    } else if (!entity) {
      setEntityMessage(t('entityNone'), 'muted');
    }
    const ce = C.checkEntity(key, entity);
    if (!ce.ok) {
      setEntityMessage(entityErrorText(ce, key), '');
      return;
    }
    if (!entity) return;
    const found = idx ? idx.lookupName(entity) : null;
    if (found) {
      if (found.multi) {
        setEntityMessage(t('entityFoundMulti', { name: found.name }), 'warning');
      } else {
        setEntityMessage(t('entityFound', { name: found.name, char: C.codeToString(found.code), code: found.code }), 'ok');
      }
    } else {
      setEntityMessage(t('entityNotFound', { name: entity }), '');
    }
  }

  function onCharInput() {
    if (state.selectedKey === null) return;
    const raw = els.charInput.value;
    if (raw === '') { setCharMessage(''); return; }
    const r = C.parseOneCodePoint(raw);
    if (!r.ok) {
      setCharMessage(t('charMultiple'), '');
      return;
    }
    const ch = C.codeToString(r.code);
    setCharMessage(t('charOk', { char: ch, code: C.formatCode(r.code) }), 'ok');
    setEditorCode(r.code, 'char');
  }

  function setEditorCode(code, source) {
    const check = C.checkCode(code);
    state.editorCodeValid = check.ok;
    state.editorCode = code;
    if (source !== 'dec') els.codeDec.value = check.ok ? String(code) : els.codeDec.value;
    if (source !== 'hex') els.codeHex.value = check.ok ? '0x' + code.toString(16).toUpperCase() : els.codeHex.value;
    if (source !== 'char') els.charInput.value = check.ok ? C.codeToString(code) : '';
    if (!check.ok) {
      const msg = codeErrorText(check.error);
      if (source === 'dec') setCodeMessage(els.codeDecMessage, msg, '');
      else if (source === 'hex') setCodeMessage(els.codeHexMessage, msg, '');
      else setCodeMessage(els.codeMessage, msg, '');
      updateEditorPreview();
      updateEntityHints();
      return;
    }
    setCodeMessage(els.codeDecMessage, '', '');
    setCodeMessage(els.codeHexMessage, '', '');
    if (check.warning === 'zero') setCodeMessage(els.codeMessage, t('codeZero'), 'warning');
    else setCodeMessage(els.codeMessage, t('codeOk', { char: C.codeToString(code) }), 'muted');
    if (source !== 'entity' && state.entityIndex) {
      const known = state.entityIndex.lookupCode(code);
      const current = state.editorEntity ? state.entityIndex.lookupName(state.editorEntity) : null;
      const matchesCode = current && !current.multi && current.code === code;
      if (!matchesCode) {
        const nextEntity = known.length ? known[0] : '';
        state.editorEntity = nextEntity;
        els.entityInput.value = nextEntity;
      }
    }
    updateEditorPreview();
    updateEntityHints();
    saveEditorToDraft();
  }

  function onDecInput() {
    const r = C.parseDecimal(els.codeDec.value);
    if (!r.ok) {
      if (els.codeDec.value.trim() === '') { setCodeMessage(els.codeDecMessage, ''); return; }
      setCodeMessage(els.codeDecMessage, r.error === 'format' ? t('decFormat') : codeErrorText(r.error), '');
      return;
    }
    setEditorCode(r.code, 'dec');
  }

  function onHexInput() {
    const r = C.parseHex(els.codeHex.value);
    if (!r.ok) {
      if (els.codeHex.value.trim() === '') { setCodeMessage(els.codeHexMessage, ''); return; }
      setCodeMessage(els.codeHexMessage, r.error === 'format' ? t('hexFormat') : codeErrorText(r.error), '');
      return;
    }
    setEditorCode(r.code, 'hex');
  }

  function onEntityInput() {
    if (state.selectedKey === null) return;
    const name = C.normalizeEntity(els.entityInput.value);
    state.editorEntity = name;
    els.entityInput.value = name;
    const ce = C.checkEntity(state.selectedKey, name);
    if (!ce.ok) {
      setEntityMessage(entityErrorText(ce, state.selectedKey), '');
      updateEditorPreview();
      saveEditorToDraft();
      return;
    }
    if (name) {
      const found = state.entityIndex ? state.entityIndex.lookupName(name) : null;
      if (found && !found.multi) {
        // Substituting the code changes the symbol; keep the input synchronized.
        if (state.editorCode !== found.code) {
          setEditorCode(found.code, 'entity');
        }
      }
    }
    updateEntityHints();
    updateEditorPreview();
    saveEditorToDraft();
  }

  function saveEditorToDraft() {
    if (state.selectedKey === null) return;
    if (!state.editorCodeValid) return;
    const ce = C.checkEntity(state.selectedKey, state.editorEntity);
    if (!ce.ok) return;
    setDraft(state.selectedKey, state.editorCode, state.editorEntity);
  }

  function renderEntitySuggestions() {
    if (state.selectedKey === null) return;
    const q = C.normalizeEntity(els.entityInput.value);
    if (!q) { els.entitySuggestions.hidden = true; return; }
    const idx = state.entityIndex;
    if (!idx) { els.entitySuggestions.hidden = true; return; }
    let matches = [];
    const ql = q.toLowerCase();
    idx.byName.forEach(function (entry, name) {
      if (name.toLowerCase().indexOf(ql) >= 0 && name !== q) matches.push(entry);
    });
    matches.sort(function (a, b) {
      const as = a.name.toLowerCase().indexOf(ql), bs = b.name.toLowerCase().indexOf(ql);
      if (as !== bs) return as - bs;
      if (a.name.length !== b.name.length) return a.name.length - b.name.length;
      return a.name < b.name ? -1 : 1;
    });
    matches = matches.slice(0, 12);
    if (!matches.length) { els.entitySuggestions.hidden = true; return; }
    els.entitySuggestions.textContent = '';
    matches.forEach(function (entry) {
      const b = document.createElement('button');
      b.type = 'button';
      const n = document.createElement('span');
      n.className = 'sugg-name';
      n.textContent = '&' + entry.name + ';';
      const v = document.createElement('span');
      v.className = 'sugg-val';
      v.textContent = entry.multi
        ? entry.codepoints.map(function (c) { return C.formatCode(c); }).join(' ')
        : C.codeToString(entry.code) + ' ' + C.formatCode(entry.code);
      b.appendChild(n);
      b.appendChild(v);
      b.addEventListener('click', function () {
        els.entityInput.value = entry.name;
        onEntityInput();
        els.entitySuggestions.hidden = true;
      });
      els.entitySuggestions.appendChild(b);
    });
    els.entitySuggestions.hidden = false;
  }

  async function pasteSymbol() {
    if (state.selectedKey === null) return;
    if (!navigator.clipboard || !navigator.clipboard.readText) {
      setCharMessage(t('pasteFailed'), '');
      return;
    }
    try {
      const text = await navigator.clipboard.readText();
      if (!text) { setCharMessage(t('pasteEmpty'), ''); return; }
      const r = C.parseOneCodePoint(text);
      if (!r.ok) {
        setCharMessage(r.error === 'multiple' ? t('pasteMultiple') : t('charMultiple'), '');
        return;
      }
      els.charInput.value = C.codeToString(r.code);
      onCharInput();
      els.charInput.focus();
    } catch (e) {
      setCharMessage(t('pasteFailed'), '');
    }
  }

  /* ---------- Rendering ---------- */
  function renderStatus() {
    const pill = els.statusPill;
    const status = !state.connected ? (state.connecting ? 'connecting' : 'disconnected') : 'connected';
    pill.className = 'status-pill status-' + status;
    els.statusText.textContent = t(status === 'connected' ? 'connected' : status === 'connecting' ? 'connecting' : 'disconnected');
    els.connectBtn.disabled = !state.supported || state.connected || state.connecting || state.busy;
    els.disconnectBtn.disabled = !state.connected;
    els.refreshBtn.disabled = !state.connected || state.busy;
    els.testModeBtn.disabled = !state.connected || state.busy;
    els.resetBtn.disabled = !state.connected || state.busy;
    els.exportBtn.disabled = !state.connected || state.busy;
    els.importBtn.disabled = !state.connected || state.busy;
    els.greenButtons.forEach(function (b) {
      b.disabled = !state.connected || state.busy;
    });
    els.terminalSendBtn.disabled = !state.connected;
    els.terminalInput.disabled = !state.connected;
    els.applyAllBtn.disabled = !state.connected || state.busy || draftCount() === 0;
    els.applyKeyBtn.disabled = !state.connected || state.busy || state.selectedKey === null;
    els.resetDraftBtn.disabled = state.busy;

    if (state.device) {
      els.deviceInfo.textContent = (state.device.version ? 'UniKey ' + state.device.version : 'UniKey') + (state.device.buildId ? ' · ' + state.device.buildId : '');
      els.greenButtons.forEach(function (b) {
        const isWin = b.getAttribute('data-green') === 'WIN';
        b.classList.toggle('is-active', isWin === !!state.device.greenWin);
        b.setAttribute('aria-pressed', isWin === !!state.device.greenWin ? 'true' : 'false');
      });
      els.testModeBtn.setAttribute('aria-pressed', state.device.testMode ? 'true' : 'false');
      els.testReadout.textContent = t('testModeLabel', { state: state.device.testMode ? t('on') : t('off') });
    } else {
      els.deviceInfo.textContent = '';
      els.greenButtons.forEach(function (b) { b.classList.remove('is-active'); b.setAttribute('aria-pressed', 'false'); });
      els.testModeBtn.setAttribute('aria-pressed', 'false');
      els.testReadout.textContent = '';
    }
  }

  function renderHeader() {
    const n = draftCount();
    if (n > 0) {
      els.draftIndicator.hidden = false;
      els.draftIndicator.textContent = n === 1 ? t('draftCountOne') : t('draftCount', { count: n });
    } else {
      els.draftIndicator.hidden = true;
      els.draftIndicator.textContent = '';
    }
    els.applyAllBtn.disabled = !state.connected || state.busy || n === 0;
  }

  function renderKeypad() {
    els.keypad.textContent = '';
    for (let i = 0; i < 16; i++) {
      const keyData = state.device ? currentKeyDraft(i) : { code: null, entity: '' };
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'key';
      btn.setAttribute('data-key', String(i));
      btn.setAttribute('aria-label', 'Key_' + i);
      if (state.selectedKey === i) btn.classList.add('is-selected');
      if (isDraftKey(i)) btn.classList.add('is-draft');
      if (state.testPressedKey === i) btn.classList.add('is-pressed');
      btn.disabled = !state.device;

      const idx = document.createElement('span');
      idx.className = 'key-index';
      idx.textContent = 'k' + String(i).padStart(2, '0');
      btn.appendChild(idx);

      const dot = document.createElement('span');
      dot.className = 'key-draft';
      btn.appendChild(dot);

      if (state.device) {
        const ch = document.createElement('span');
        ch.className = 'key-char';
        ch.textContent = C.codeToString(keyData.code);
        btn.appendChild(ch);
        const codeEl = document.createElement('span');
        codeEl.className = 'key-code';
        codeEl.textContent = C.formatCode(keyData.code);
        btn.appendChild(codeEl);
        if (keyData.entity) {
          const ent = document.createElement('span');
          ent.className = 'key-entity';
          ent.textContent = '&' + keyData.entity + ';';
          ent.title = '&' + keyData.entity + ';';
          btn.appendChild(ent);
        }
      } else {
        const ph = document.createElement('span');
        ph.className = 'key-char muted';
        ph.textContent = '—';
        btn.appendChild(ph);
      }

      (function (keyNum) {
        btn.addEventListener('click', function () {
          if (!state.device) return;
          state.selectedKey = keyNum;
          renderKeypad();
          syncEditorFromKey();
        });
      })(i);
      els.keypad.appendChild(btn);
    }
  }

  function renderAll() {
    renderStatus();
    renderHeader();
    renderKeypad();
    syncEditorFromKey();
  }

  /* ---------- Export / Import ---------- */
  function timestampName() {
    const d = new Date();
    function p(n) { return String(n).padStart(2, '0'); }
    return d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + '-' + p(d.getHours()) + p(d.getMinutes()) + p(d.getSeconds());
  }

  function autoExportFilename() {
    return t('exportName') + '-' + timestampName() + '.json';
  }

  function sanitizeExportFilename(raw) {
    let s = String(raw == null ? '' : raw).trim().replace(/[\\/:*?"<>|\u0000-\u001F]/g, '_');
    s = s.replace(/^\.+/, '').trim();
    if (!s) return autoExportFilename();
    if (!/\.json$/i.test(s)) s += '.json';
    return s;
  }

  async function exportConfig() {
    if (!state.connected || !state.device || state.busy) return;
    const n = draftCount();
    if (n > 0) {
      const body = document.createElement('div');
      const p = document.createElement('p');
      p.textContent = t('confirmBodyExport', { count: n });
      p.className = 'warn-text';
      body.appendChild(p);
      const answer = await confirmDialog(t('confirmTitleExport'), body, [
        { label: t('confirmCancel'), value: 'cancel' },
        { label: t('confirmExport'), value: 'export', primary: true }
      ]);
      if (answer !== 'export') return;
    }
    state.busy = true;
    try {
      // Always read the actual device state before exporting.
      const info = await queryConfig();
      if (info) state.device = info;
      const data = C.makeExport(state.device, new Date());
      const blob = new Blob([JSON.stringify(data, null, 2) + '\n'], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      let filename;
      if (state.exportNameAuto || !els.exportFilename.value.trim()) {
        filename = autoExportFilename();
        els.exportFilename.value = filename;
      } else {
        filename = sanitizeExportFilename(els.exportFilename.value);
        els.exportFilename.value = filename;
      }
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      setBanner(n > 0 ? t('bannerExportWithDrafts', { count: n }) : t('bannerExportNoDrafts'), '');
      logInfo(LANG === 'ru' ? 'Конфигурация экспортирована в файл.' : 'Configuration exported to a file.');
    } catch (err) {
      logError(err.message);
      setMessage(err.message);
    }
    state.busy = false;
    renderAll();
  }

  function showImportErrors(title, errors, warnings) {
    const body = document.createElement('div');
    const p = document.createElement('p');
    p.textContent = t('importErrors');
    body.appendChild(p);
    const ul = document.createElement('ul');
    ul.className = 'error-list';
    errors.forEach(function (e) {
      const li = document.createElement('li');
      li.textContent = e.key !== null && e.key !== undefined ? 'Key_' + e.key + ': ' + e.code : e.code;
      ul.appendChild(li);
    });
    body.appendChild(ul);
    if (warnings && warnings.length) {
      const wp = document.createElement('p');
      wp.textContent = t('importWarnings');
      body.appendChild(wp);
    }
    confirmDialog(title, body, [{ label: 'OK', value: 'ok', primary: true }]);
  }

  async function onImportFileSelected() {
    const file = els.importFile.files && els.importFile.files[0];
    els.importFile.value = '';
    if (!file || !state.connected || !state.device) return;
    let text;
    try { text = await file.text(); } catch (e) { showImportErrors(t('confirmTitleImportErrors'), [{ code: 'read' }]); return; }
    let obj;
    try { obj = JSON.parse(text); } catch (e) { showImportErrors(t('confirmTitleImportErrors'), [{ code: t('invalidJson') }]); return; }
    const validation = C.validateImport(obj);
    if (!validation.ok) {
      showImportErrors(t('confirmTitleImportErrors'), validation.errors, validation.warnings);
      return;
    }
    const diff = C.computeImportDiff(validation.config, state.device);
    if (!diff.keys.length && !diff.greenChanged) {
      setBanner(t('noChanges'), '');
      return;
    }
    const body = document.createElement('div');
    const p = document.createElement('p');
    p.textContent = t('confirmBodyImport');
    body.appendChild(p);
    const ul = document.createElement('ul');
    ul.className = 'diff-list';
    if (diff.greenChanged) {
      const gli = document.createElement('li');
      gli.textContent = t('greenHeader', {
        from: diff.greenFrom ? 'WIN' : 'GNOME',
        to: diff.greenTo ? 'WIN' : 'GNOME'
      });
      ul.appendChild(gli);
    }
    diff.keys.forEach(function (c) {
      const li = document.createElement('li');
      const from = C.codeToString(c.codeFrom) + ' ' + C.formatCode(c.codeFrom) + (c.entityFrom ? ' &' + c.entityFrom + ';' : '');
      const to = C.codeToString(c.codeTo) + ' ' + C.formatCode(c.codeTo) + (c.entityTo ? ' &' + c.entityTo + ';' : '');
      li.textContent = t('importedHeader', { n: c.key, from: from, to: to });
      ul.appendChild(li);
    });
    body.appendChild(ul);
    if (draftCount() > 0) {
      const warn = document.createElement('p');
      warn.className = 'warn-text';
      warn.textContent = t('warningDraftDiscard');
      body.appendChild(warn);
    }
    if (validation.warnings.length) {
      const wl = document.createElement('p');
      wl.className = 'warn-text';
      wl.textContent = validation.warnings.map(function (w) {
        return w.code === 'zero' ? 'Key_' + w.key + ': ' + t('zeroWarning') : w.code;
      }).join('; ');
      body.appendChild(wl);
    }
    const answer = await confirmDialog(t('confirmTitleImport'), body, [
      { label: t('confirmCancel'), value: 'cancel' },
      { label: t('confirmImport'), value: 'import', primary: true }
    ]);
    if (answer !== 'import') return;
    state.busy = true;
    try {
      // Discard drafts as agreed
      state.drafts = {};
      // Green mode first (single toggle command)
      if (validation.config.greenWin !== state.device.greenWin) {
        await serialWrite('g');
        await delay(450);
      }
      for (let i = 0; i < validation.config.keys.length; i++) {
        const k = validation.config.keys[i];
        const cur = state.device.keys[i] || { code: 0, entity: '' };
        if (k.code !== cur.code) {
          await serialWrite('k' + i + '=' + k.code);
          await delay(450);
        }
        if ((k.entity || '') !== (cur.entity || '')) {
          await serialWrite('e' + i + '=' + (k.entity || ''));
          await delay(450);
        }
      }
      await delay(300);
      const info = await queryConfig();
      if (info) state.device = info;
      const mode = state.device ? (state.device.greenWin ? 'WIN' : 'GNOME') : (validation.config.greenWin ? 'WIN' : 'GNOME');
      setBanner(t('bannerImport', { count: diff.keys.length, mode: mode }), '');
      logInfo(LANG === 'ru' ? 'Импорт конфигурации выполнен.' : 'Configuration import completed.');
    } catch (err) {
      logError(err.message);
      setMessage(err.message);
    }
    state.busy = false;
    syncEditorFromKey();
    renderAll();
  }

  /* ---------- Terminal ---------- */
  async function runTerminalCommand(raw) {
    const cmd = String(raw || '').trim();
    if (!cmd || !state.connected) return;
    if (state.commandHistory[state.commandHistory.length - 1] !== cmd) state.commandHistory.push(cmd);
    state.historyIndex = -1;
    if (cmd === '&F' || cmd === '&f') {
      const answer = await confirmDialog(t('confirmTitleCommand'), t('confirmBodyCommand', { cmd: cmd }), [
        { label: t('confirmCancel'), value: 'cancel' },
        { label: t('confirmSend'), value: 'send', danger: true }
      ]);
      if (answer !== 'send') return;
    }
    try {
      await serialWrite(cmd);
      await delay(650);
      // Modifying commands invalidate local state; resynchronize from the device.
      const modifying = /^([ke]|&[Ff])/.test(cmd);
      const info = await queryConfig();
      if (info) {
        state.device = info;
        if (modifying) {
          state.drafts = {};
          state.selectedKey = state.selectedKey;
        }
        renderAll();
        syncEditorFromKey();
      }
    } catch (err) {
      logError(err.message);
      setMessage(err.message);
    }
  }

  /* ---------- Theme ---------- */
  function toggleTheme() {
    const cur = document.documentElement.getAttribute('data-theme') || 'light';
    const next = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('unikey-theme', next); } catch (e) {}
  }

  /* ---------- Wire up ---------- */
  function init() {
    // Entities table is loaded by entities.js as window.UniKeyEntities
    if (window.UniKeyEntities) {
      state.entityIndex = C.buildEntityIndex(window.UniKeyEntities.entities || window.UniKeyEntities);
      addLog('info', 'Loaded ' + state.entityIndex.count + ' HTML entities.');
    }

    if (!state.supported) {
      els.unsupportedFlash.hidden = false;
      els.unsupportedFlash.textContent = t('unsupported');
      els.connectBtn.disabled = true;
    }

    els.connectBtn.addEventListener('click', connect);
    els.disconnectBtn.addEventListener('click', function () { disconnect(false); });
    els.refreshBtn.addEventListener('click', function () { refreshFromDevice(false); });
    els.testModeBtn.addEventListener('click', toggleTestMode);
    els.resetBtn.addEventListener('click', resetToDefaults);
    els.exportFilename.value = autoExportFilename();
    els.exportFilename.addEventListener('input', function () {
      state.exportNameAuto = els.exportFilename.value.trim() === '';
    });
    els.exportBtn.addEventListener('click', exportConfig);
    els.importBtn.addEventListener('click', function () { if (els.importFile) els.importFile.click(); });
    els.importFile.addEventListener('change', onImportFileSelected);
    els.applyAllBtn.addEventListener('click', applyAll);
    els.themeToggle.addEventListener('click', toggleTheme);
    els.clearLogBtn.addEventListener('click', function () {
      state.logEntries = [];
      els.terminalLog.textContent = '';
      addLog('info', t('logsCleared'));
    });

    els.greenButtons.forEach(function (b) {
      b.addEventListener('click', function () {
        setGreenMode(b.getAttribute('data-green') === 'WIN');
      });
    });

    els.charInput.addEventListener('input', onCharInput);
    els.charInput.addEventListener('paste', function (e) {
      // Let the default paste happen, then validate on input.
      setTimeout(onCharInput, 0);
    });
    els.pasteBtn.addEventListener('click', pasteSymbol);
    els.codeDec.addEventListener('input', onDecInput);
    els.codeHex.addEventListener('input', onHexInput);
    els.entityInput.addEventListener('input', function () { onEntityInput(); renderEntitySuggestions(); });
    els.entityInput.addEventListener('blur', function () {
      setTimeout(function () { els.entitySuggestions.hidden = true; }, 150);
    });
    els.entityInput.addEventListener('focus', function () { renderEntitySuggestions(); });
    els.applyKeyBtn.addEventListener('click', applySelectedKey);
    els.resetDraftBtn.addEventListener('click', function () {
      if (state.selectedKey === null) return;
      delete state.drafts[state.selectedKey];
      syncEditorFromKey();
      renderHeader();
      renderKeypad();
    });

    els.terminalForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const value = els.terminalInput.value;
      els.terminalInput.value = '';
      runTerminalCommand(value);
    });
    els.terminalInput.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowUp') {
        if (!state.commandHistory.length) return;
        e.preventDefault();
        if (state.historyIndex < 0) state.historyIndex = state.commandHistory.length;
        if (state.historyIndex > 0) state.historyIndex--;
        els.terminalInput.value = state.commandHistory[state.historyIndex];
      } else if (e.key === 'ArrowDown') {
        if (state.historyIndex < 0) return;
        e.preventDefault();
        if (state.historyIndex < state.commandHistory.length - 1) {
          state.historyIndex++;
          els.terminalInput.value = state.commandHistory[state.historyIndex];
        } else {
          state.historyIndex = -1;
          els.terminalInput.value = '';
        }
      }
    });

    if (navigator.serial && navigator.serial.addEventListener) {
      navigator.serial.addEventListener('disconnect', function (e) {
        if (state.port && e.target === state.port) {
          handleDisconnect(t('bannerDisconnected'));
        }
      });
    }

    function leaveTestMode() {
      if (state.writer && state.device && state.device.testMode) {
        try { state.writer.write(new TextEncoder().encode('t\r\n')); } catch (err) {}
      }
    }
    window.addEventListener('beforeunload', leaveTestMode);
    window.addEventListener('pagehide', leaveTestMode);

    renderAll();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
