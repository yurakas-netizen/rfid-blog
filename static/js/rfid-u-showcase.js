(function () {
  var dataEl = document.getElementById('rfidu-i18n-data');
  if (!dataEl) return;

  var DATA;
  try {
    DATA = JSON.parse((dataEl.value !== undefined ? dataEl.value : dataEl.textContent) || '{}');
    if (typeof DATA === 'string') {
      DATA = JSON.parse(DATA);
    }
  } catch (_e) {
    return;
  }

  if (!DATA || typeof DATA !== 'object') return;

  var APP_URL = DATA.appUrl || 'https://rfid-u.netlify.app/';
  var DEMO = DATA.uiDemo || {};
  var SCREEN_TABS = Array.isArray(DATA.screenTabs) ? DATA.screenTabs : [];

  var stageOuter = document.getElementById('rfiduViewportOuter');
  var scaleSlot = document.getElementById('rfiduScaleSlot');
  var bezel = document.getElementById('rfiduDeviceBezel');
  var bezelScreen = document.getElementById('rfiduBezelScreen');
  var liveNoticeBar = document.getElementById('rfiduLiveBar');

  if (!stageOuter || !scaleSlot || !bezel || !bezelScreen) return;

  // Default to LIVE embedded app (https://rfid-u.netlify.app/ allows framing directly)
  var state = {
    mode: 'live',          // 'live' | 'interactive'
    device: 'desktop',     // 'desktop' | 'tablet' | 'phone'
    appTheme: 'midnight',  // 'midnight' | 'nordic' | 'steel' | 'desert'
    screen: 'hub',         // 'hub' | 'audits' | 'tamper' | 'radar' | 'sync' | 'bridge'
    tamperBroken: false,
    radarIdx: 1,
    scanPulseCount: 1482
  };

  var RADAR_STEPS = [
    { dbm: '-64 dBm', dist: '4.2 m', pct: 34 },
    { dbm: '-46 dBm', dist: '1.6 m', pct: 68 },
    { dbm: '-31 dBm', dist: '0.35 m', pct: 94 }
  ];

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function applyScale() {
    var availW = Math.max(260, stageOuter.clientWidth - 28);
    var baseW = state.device === 'desktop' ? 1280 : state.device === 'tablet' ? 788 : 414;
    var baseH = state.device === 'desktop' ? 800 : state.device === 'tablet' ? 980 : 814;
    var scale = Math.min(1, availW / baseW);

    bezel.style.transform = scale < 0.999 ? 'scale(' + scale.toFixed(4) + ')' : 'none';
    scaleSlot.style.height = Math.round(baseH * scale) + 'px';
  }

  function renderNavButtons() {
    return SCREEN_TABS.map(function (t) {
      var active = t.id === state.screen ? ' is-active' : '';
      return '<button type="button" class="rfidu-app__nav-btn' + active + '" data-screen-btn="' + esc(t.id) + '">' + esc(t.label) + '</button>';
    }).join('');
  }

  function renderPhoneBottomNav() {
    var picks = ['hub', 'audits', 'tamper', 'radar'];
    return picks.map(function (id) {
      var tab = SCREEN_TABS.find(function (x) { return x.id === id; }) || { id: id, label: id };
      var active = state.screen === id ? ' is-active' : '';
      return '<button type="button" class="rfidu-app__bottom-btn' + active + '" data-screen-btn="' + esc(id) + '">' + esc(tab.label) + '</button>';
    }).join('');
  }

  function renderScreenBody() {
    if (state.screen === 'hub') {
      var kpis = (DEMO.hubKpis || []).map(function (k, idx) {
        var val = idx === 0 ? String(state.scanPulseCount).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : k.v;
        return '<div class="rfidu-app__kpi">' +
          '<div class="rfidu-app__kpi-k">' + esc(k.k) + '</div>' +
          '<div class="rfidu-app__kpi-v">' + esc(val) + '</div>' +
          '<div class="rfidu-app__kpi-s">' + esc(k.sub) + '</div>' +
        '</div>';
      }).join('');

      var modCards = [
        { target: 'audits', ico: 'DOC', title: (SCREEN_TABS[1] && SCREEN_TABS[1].label) || 'Audits', meta: '5 statuses' },
        { target: 'hub', ico: 'AST', title: (DEMO.hubKpis && DEMO.hubKpis[0] && DEMO.hubKpis[0].k) || 'Assets', meta: 'EPC · s1-s5' },
        { target: 'radar', ico: 'RSSI', title: (SCREEN_TABS[3] && SCREEN_TABS[3].label) || 'Geiger', meta: 'RSSI · dBm' },
        { target: 'bridge', ico: 'WRT', title: 'Tag Encoder', meta: 'RF Lv 1-2' },
        { target: 'audits', ico: 'LOC', title: '[RFID:...] Zones', meta: 'Room Trigger' },
        { target: 'sync', ico: 'ERP', title: (SCREEN_TABS[4] && SCREEN_TABS[4].label) || 'Sync', meta: '1C · XLSX · CSV' },
        { target: 'tamper', ico: '200h', title: (SCREEN_TABS[2] && SCREEN_TABS[2].label) || 'Tamper Lab', meta: 'NXP G2iL+' },
        { target: 'bridge', ico: 'WS', title: (SCREEN_TABS[5] && SCREEN_TABS[5].label) || 'Bridge', meta: '127.0.0.1:5084' }
      ].map(function (c) {
        return '<button type="button" class="rfidu-app__mod-card" data-screen-btn="' + esc(c.target) + '">' +
          '<div class="rfidu-app__mod-top"><span class="rfidu-app__mod-ico">' + esc(c.ico) + '</span><span>&rarr;</span></div>' +
          '<div><div class="rfidu-app__mod-name">' + esc(c.title) + '</div><div class="rfidu-app__mod-meta">' + esc(c.meta) + '</div></div>' +
        '</button>';
      }).join('');

      var rows = (DEMO.auditRows || []).slice(0, 3).map(function (r) {
        return '<tr>' +
          '<td><strong>' + esc(r.name) + '</strong></td>' +
          '<td class="rfidu-app__mono">' + esc(r.epc) + '</td>' +
          '<td>' + esc(r.room) + '</td>' +
          '<td><span class="rfidu-app__state-tag is-' + esc(r.state) + '">' + esc(r.state) + '</span></td>' +
          '<td class="rfidu-app__mono">' + esc(r.rssi) + '</td>' +
        '</tr>';
      }).join('');

      return '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px">' +
          '<div><h3 class="rfidu-app__h2">' + esc(DEMO.hubTitle) + '</h3><p class="rfidu-app__sub">' + esc(DEMO.wsConnected) + '</p></div>' +
          '<button type="button" class="rfidu-app__action-btn" data-act="pulse-scan">' + esc(DEMO.simulateScan) + '</button>' +
        '</div>' +
        '<div class="rfidu-app__kpi-grid">' + kpis + '</div>' +
        '<div class="rfidu-app__mod-grid">' + modCards + '</div>' +
        '<div class="rfidu-app__panel">' +
          '<table class="rfidu-app__table"><thead><tr><th>Asset</th><th>EPC</th><th>Room</th><th>State</th><th>RSSI</th></tr></thead>' +
          '<tbody>' + rows + '</tbody></table>' +
        '</div>';
    }

    if (state.screen === 'audits') {
      var statesHtml = (DEMO.auditStates || []).map(function (s) {
        return '<div class="rfidu-app__state-box is-' + esc(s.tone) + '">' +
          '<span class="rfidu-app__state-code">' + esc(s.code) + '</span>' +
          '<strong>' + esc(s.count) + '</strong> · <span style="font-size:11px;color:var(--app-muted)">' + esc(s.label) + '</span>' +
        '</div>';
      }).join('');

      var auditRows = (DEMO.auditRows || []).map(function (r) {
        return '<tr>' +
          '<td><strong>' + esc(r.name) + '</strong></td>' +
          '<td class="rfidu-app__mono">' + esc(r.epc) + '</td>' +
          '<td>' + esc(r.room) + '</td>' +
          '<td><span class="rfidu-app__state-tag is-' + esc(r.state) + '">' + esc(r.state) + '</span></td>' +
          '<td class="rfidu-app__mono">' + esc(r.tamper) + '</td>' +
        '</tr>';
      }).join('');

      return '<h3 class="rfidu-app__h2">' + esc(DEMO.auditsTitle) + '</h3>' +
        '<div class="rfidu-app__states-row">' + statesHtml + '</div>' +
        '<div class="rfidu-app__panel">' +
          '<table class="rfidu-app__table"><thead><tr><th>Asset</th><th>EPC</th><th>Room</th><th>Status</th><th>Tamper</th></tr></thead>' +
          '<tbody>' + auditRows + '</tbody></table>' +
        '</div>';
    }

    if (state.screen === 'tamper') {
      var broken = state.tamperBroken;
      var statusText = broken ? DEMO.tamperLoopBroken : DEMO.tamperLoopClosed;
      var wordHex = broken ? '0x0000' : '0x8000';
      var bitVal = broken ? '0 (TAMPER)' : '1 (OK)';
      var toneColor = broken ? 'var(--app-danger)' : 'var(--app-ok)';

      return '<h3 class="rfidu-app__h2">' + esc(DEMO.tamperTitle) + '</h3>' +
        '<div class="rfidu-app__panel" style="display:flex;flex-direction:column;gap:12px">' +
          '<div class="rfidu-app__mono" style="color:var(--app-muted)">WS &rarr; {"cmd":"check_tamper","bank":"EPC","word":"0x20","bit":"200h"}</div>' +
          '<div style="padding:14px;border-radius:8px;background:var(--app-surface-2);border:1px solid var(--app-border)">' +
            '<div style="font-size:12px;color:var(--app-muted)">' + esc(DEMO.tamperWord) + ' &middot; EPC: E280 1105 2000 7A9C</div>' +
            '<div style="font-size:17px;font-weight:800;margin-top:6px;color:' + toneColor + '">' + esc(statusText) + '</div>' +
            '<div class="rfidu-app__mono" style="margin-top:6px">Word 0x20 = ' + wordHex + ' &middot; Bit 200h = ' + bitVal + '</div>' +
          '</div>' +
          '<div><button type="button" class="rfidu-app__action-btn" data-act="toggle-tamper">' + esc(DEMO.tamperToggle) + '</button></div>' +
        '</div>';
    }

    if (state.screen === 'radar') {
      var r = RADAR_STEPS[state.radarIdx % RADAR_STEPS.length];
      return '<h3 class="rfidu-app__h2">' + esc(DEMO.radarTitle) + '</h3>' +
        '<div class="rfidu-app__panel">' +
          '<div style="font-size:12px;color:var(--app-muted);margin-bottom:12px">' + esc(DEMO.radarTarget) + '</div>' +
          '<div class="rfidu-radar-wrap">' +
            '<div class="rfidu-radar-circle">' +
              '<span class="rfidu-radar-ring r1"></span>' +
              '<span class="rfidu-radar-ring r2"></span>' +
              '<div class="rfidu-radar-dbm">' + esc(r.dbm) + '<div style="font-size:12px;color:var(--app-accent)">~' + esc(r.dist) + ' · ' + r.pct + '%</div></div>' +
            '</div>' +
            '<div style="display:flex;flex-direction:column;gap:10px">' +
              '<div class="rfidu-app__mono">WS &rarr; {"cmd":"find_epc","epc":"3034257BF4600001"}</div>' +
              '<div class="rfidu-app__mono" style="color:var(--app-ok)">RssiNormalizer.setRssiInDbm(true) &rarr; ' + esc(r.dbm) + '</div>' +
              '<div><button type="button" class="rfidu-app__action-btn" data-act="step-radar">' + esc(DEMO.radarPulse) + '</button></div>' +
            '</div>' +
          '</div>' +
        '</div>';
    }

    if (state.screen === 'sync') {
      return '<h3 class="rfidu-app__h2">' + esc(DEMO.syncTitle) + '</h3>' +
        '<div class="rfidu-app__panel">' +
          '<table class="rfidu-app__table">' +
            '<thead><tr><th>' + esc(DEMO.syncCol1) + '</th><th>' + esc(DEMO.syncCol2) + '</th><th>' + esc(DEMO.syncCol3) + '</th><th>' + esc(DEMO.syncCol4) + '</th></tr></thead>' +
            '<tbody>' +
              '<tr><td class="rfidu-app__mono">OS-00412</td><td>Cisco Nexus 93180</td><td class="rfidu-app__mono">3034 257B F460 0001</td><td class="rfidu-app__mono" style="color:var(--app-ok)">OK (Upsert Kept)</td></tr>' +
              '<tr><td class="rfidu-app__mono">OS-00419</td><td>=CMD|calc Formula</td><td class="rfidu-app__mono">—</td><td class="rfidu-app__mono" style="color:var(--app-warn)">Sanitized (= stripped)</td></tr>' +
              '<tr><td class="rfidu-app__mono">OS-00425</td><td>Tektronix MSO54</td><td class="rfidu-app__mono">E280 6894 0000 40B2</td><td class="rfidu-app__mono" style="color:var(--app-ok)">OK (UTF-8 / Win-1251)</td></tr>' +
            '</tbody>' +
          '</table>' +
        '</div>';
    }

    return '<h3 class="rfidu-app__h2">' + esc(DEMO.bridgeTitle) + '</h3>' +
      '<div class="rfidu-app__panel" style="display:flex;flex-direction:column;gap:10px">' +
        '<div class="rfidu-app__mono">Package: ' + esc(DEMO.bridgePkg) + '</div>' +
        '<div class="rfidu-app__mono">Endpoint: ws://127.0.0.1:5084 · Pairing PIN: 849210</div>' +
        '<div class="rfidu-app__mono">' + esc(DEMO.bridgePower) + '</div>' +
        '<div class="rfidu-app__mono" style="padding:10px;border-radius:8px;background:var(--app-surface-2);border:1px solid var(--app-border)">' +
          '&larr; {"event":"status","reader":"URFIDLibrary v2.5.0718","region":"EU","powerDbm":30,"battery":"Unrestricted"}' +
        '</div>' +
      '</div>';
  }

  function render() {
    bezel.className = 'rfidu-device-bezel is-' + state.device;

    document.querySelectorAll('[data-device-btn]').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-device-btn') === state.device);
    });
    document.querySelectorAll('[data-mode-btn]').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-mode-btn') === state.mode);
    });
    document.querySelectorAll('[data-app-theme]').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-app-theme') === state.appTheme);
    });
    document.querySelectorAll('[data-screen-btn]').forEach(function (btn) {
      btn.classList.toggle('is-active', state.mode === 'interactive' && btn.getAttribute('data-screen-btn') === state.screen);
    });

    if (liveNoticeBar) {
      liveNoticeBar.style.display = state.mode === 'live' ? 'flex' : 'none';
    }

    if (state.mode === 'live') {
      var existingIframe = bezelScreen.querySelector('iframe.rfidu-live-iframe');
      if (!existingIframe) {
        bezelScreen.innerHTML =
          '<iframe class="rfidu-live-iframe" src="' + esc(APP_URL) + '" title="RFID-U Live Web App" allow="clipboard-read; clipboard-write; fullscreen"></iframe>';
      }
      applyScale();
      return;
    }

    var activeTab = SCREEN_TABS.find(function (x) { return x.id === state.screen; }) || { label: 'Command Hub' };

    bezelScreen.innerHTML =
      '<div class="rfidu-app" data-app-theme="' + esc(state.appTheme) + '">' +
        '<aside class="rfidu-app__sidebar">' +
          '<div class="rfidu-app__brand">' +
            '<span class="rfidu-app__logo-badge" aria-hidden="true">' +
              '<svg width="18" height="18" viewBox="0 0 24 24" fill="none">' +
                '<circle cx="12" cy="12" r="2.2" fill="currentColor"/>' +
                '<path d="M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' +
                '<path d="M5.5 5.5a9.2 9.2 0 0 0 0 13M18.5 5.5a9.2 9.2 0 0 1 0 13" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' +
              '</svg>' +
            '</span>' +
            '<div>' +
              '<div class="rfidu-app__brand-name">RFID-U</div>' +
              '<div class="rfidu-app__brand-sub">' + esc(DEMO.brandSub) + '</div>' +
            '</div>' +
          '</div>' +
          '<nav class="rfidu-app__nav">' + renderNavButtons() + '</nav>' +
          '<div class="rfidu-app__sidebar-foot">' +
            '<strong style="color:var(--app-text)">RFID UKRAINE</strong><br>' +
            esc(DEMO.shiftPin) + '<br>' +
            esc(DEMO.offlineReady) +
          '</div>' +
        '</aside>' +
        '<div class="rfidu-app__workspace">' +
          '<header class="rfidu-app__topbar">' +
            '<span class="rfidu-app__crumb">RFID-U / ' + esc(activeTab.label) + '</span>' +
            '<div class="rfidu-app__top-right">' +
              '<span class="rfidu-app__lang-strip">UA · EN · DA · DE · FR · RU</span>' +
              '<button type="button" class="rfidu-app__sync-cta" data-screen-btn="sync">Sync</button>' +
            '</div>' +
          '</header>' +
          '<div class="rfidu-app__body">' +
            renderScreenBody() +
          '</div>' +
          '<nav class="rfidu-app__bottom-nav">' +
            renderPhoneBottomNav() +
          '</nav>' +
        '</div>' +
      '</div>';

    applyScale();
  }

  document.addEventListener('click', function (e) {
    var devBtn = e.target.closest('[data-device-btn]');
    if (devBtn) {
      state.device = devBtn.getAttribute('data-device-btn') || 'desktop';
      render();
      return;
    }

    var modeBtn = e.target.closest('[data-mode-btn]');
    if (modeBtn) {
      state.mode = modeBtn.getAttribute('data-mode-btn') || 'live';
      render();
      return;
    }

    var themeBtn = e.target.closest('[data-app-theme]');
    if (themeBtn) {
      state.appTheme = themeBtn.getAttribute('data-app-theme') || 'midnight';
      state.mode = 'interactive';
      render();
      return;
    }

    var scrBtn = e.target.closest('[data-screen-btn]');
    if (scrBtn) {
      state.screen = scrBtn.getAttribute('data-screen-btn') || 'hub';
      state.mode = 'interactive';
      render();
      return;
    }

    var actBtn = e.target.closest('[data-act]');
    if (actBtn) {
      var act = actBtn.getAttribute('data-act');
      if (act === 'pulse-scan') {
        state.scanPulseCount += 3;
      } else if (act === 'toggle-tamper') {
        state.tamperBroken = !state.tamperBroken;
      } else if (act === 'step-radar') {
        state.radarIdx = (state.radarIdx + 1) % RADAR_STEPS.length;
      }
      render();
    }
  });

  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(applyScale).observe(stageOuter);
  } else {
    window.addEventListener('resize', applyScale);
  }

  render();
})();
