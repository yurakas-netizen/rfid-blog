(function () {
  var dataEl = document.getElementById('rfidu-i18n-data');
  if (!dataEl) return;

  var DATA;
  try {
    DATA = JSON.parse(dataEl.textContent || '{}');
  } catch (_e) {
    return;
  }

  var APP_URL = DATA.appUrl || 'https://rfid-u.netlify.app/';
  var DEMO = DATA.uiDemo || {};
  var SCREEN_TABS = DATA.screenTabs || [];

  var stageOuter = document.getElementById('rfiduViewportOuter');
  var scaleSlot = document.getElementById('rfiduScaleSlot');
  var bezel = document.getElementById('rfiduDeviceBezel');
  var bezelScreen = document.getElementById('rfiduBezelScreen');
  var liveNoticeBar = document.getElementById('rfiduLiveBar');

  if (!stageOuter || !scaleSlot || !bezel || !bezelScreen) return;

  var state = {
    mode: 'interactive', // 'interactive' | 'live'
    device: 'desktop',   // 'desktop' | 'tablet' | 'phone'
    appTheme: 'midnight', // 'midnight' | 'nordic' | 'steel' | 'desert'
    screen: 'hub',       // 'hub' | 'audits' | 'tamper' | 'radar' | 'sync' | 'bridge'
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
    var baseH = state.device === 'desktop' ? 780 : state.device === 'tablet' ? 980 : 814;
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
          '<h3 class="rfidu-app__h2">' + esc(DEMO.hubTitle) + '</h3>' +
          '<button type="button" class="rfidu-app__action-btn" data-act="pulse-scan">' + esc(DEMO.simulateScan) + '</button>' +
        '</div>' +
        '<div class="rfidu-app__kpi-grid">' + kpis + '</div>' +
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

    // bridge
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

    // Sync active buttons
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
      btn.classList.toggle('is-active', btn.getAttribute('data-screen-btn') === state.screen);
    });

    if (liveNoticeBar) {
      liveNoticeBar.style.display = state.mode === 'live' ? 'flex' : 'none';
    }

    if (state.mode === 'live') {
      var existingIframe = bezelScreen.querySelector('iframe.rfidu-live-iframe');
      if (!existingIframe) {
        bezelScreen.innerHTML =
          '<iframe class="rfidu-live-iframe" src="' + esc(APP_URL) + '" title="RFID-U Live Web App" loading="lazy" allow="clipboard-read; clipboard-write"></iframe>';
      }
      applyScale();
      return;
    }

    bezelScreen.innerHTML =
      '<div class="rfidu-app" data-app-theme="' + esc(state.appTheme) + '">' +
        '<aside class="rfidu-app__sidebar">' +
          '<div class="rfidu-app__brand">' +
            '<div class="rfidu-app__brand-name">RFID-U v1.5</div>' +
            '<div class="rfidu-app__brand-sub">' + esc(DEMO.brandSub) + '</div>' +
          '</div>' +
          '<nav class="rfidu-app__nav">' + renderNavButtons() + '</nav>' +
          '<div class="rfidu-app__sidebar-foot">' +
            esc(DEMO.tenantBadge) + '<br>' +
            esc(DEMO.shiftPin) + '<br>' +
            esc(DEMO.offlineReady) +
          '</div>' +
        '</aside>' +
        '<div class="rfidu-app__workspace">' +
          '<header class="rfidu-app__topbar">' +
            '<span class="rfidu-app__ws-pill">' + esc(DEMO.wsConnected) + '</span>' +
            '<span class="rfidu-app__meta-line">' + esc(DEMO.offlineReady) + '</span>' +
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
      state.mode = modeBtn.getAttribute('data-mode-btn') || 'interactive';
      render();
      return;
    }

    var themeBtn = e.target.closest('[data-app-theme]');
    if (themeBtn) {
      state.appTheme = themeBtn.getAttribute('data-app-theme') || 'midnight';
      if (state.mode !== 'interactive') state.mode = 'interactive';
      render();
      return;
    }

    var scrBtn = e.target.closest('[data-screen-btn]');
    if (scrBtn) {
      state.screen = scrBtn.getAttribute('data-screen-btn') || 'hub';
      if (state.mode !== 'interactive') state.mode = 'interactive';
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
