(function () {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  var cfg = window.__RFID_ANALYTICS__;
  if (!cfg || typeof cfg !== 'object') return;

  var pathname = String(window.location.pathname || '/');
  var isAdminPath = pathname === '/admin' || pathname.indexOf('/admin/') === 0;
  if (isAdminPath && !cfg.trackAdminPages) return;

  var debugMode = false;
  try {
    var qs = new URLSearchParams(window.location.search || '');
    if (qs.get('clarity_debug') === '1') {
      debugMode = true;
      sessionStorage.setItem('rfid_clarity_debug', '1');
    } else if (qs.get('clarity_debug') === '0') {
      sessionStorage.removeItem('rfid_clarity_debug');
    } else if (sessionStorage.getItem('rfid_clarity_debug') === '1') {
      debugMode = true;
    }
  } catch (_) {}

  var dnt =
    navigator.doNotTrack === '1' ||
    navigator.doNotTrack === 'yes' ||
    window.doNotTrack === '1';
  if (cfg.respectDoNotTrack && dnt && !debugMode) return;

  var host = String(window.location.hostname || '').toLowerCase();
  var isLocal =
    !host ||
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host === '0.0.0.0' ||
    host === '::1' ||
    host.endsWith('.local');

  var projectId = typeof cfg.clarityProjectId === 'string' ? cfg.clarityProjectId.trim().toLowerCase() : '';
  var validId = /^[a-z0-9]{6,20}$/.test(projectId);
  var shouldLoadRemote = Boolean(cfg.clarityEnabled && validId && (cfg.trackLocalhost || !isLocal));

  if (!shouldLoadRemote && !debugMode) return;

  if (shouldLoadRemote && !window.__RFID_CLARITY_LOADED__) {
    window.__RFID_CLARITY_LOADED__ = true;
    (function (c, l, a, r, i, t, y) {
      c[a] =
        c[a] ||
        function () {
          (c[a].q = c[a].q || []).push(arguments);
        };
      t = l.createElement(r);
      t.async = 1;
      t.src = 'https://www.clarity.ms/tag/' + i;
      y = l.getElementsByTagName(r)[0];
      if (y && y.parentNode) {
        y.parentNode.insertBefore(t, y);
      } else {
        l.head.appendChild(t);
      }
    })(window, document, 'clarity', 'script', projectId);
  }

  function cSet(key, value) {
    var k = String(key || '').trim();
    var v = String(value == null ? '' : value).trim().slice(0, 120);
    if (!k || !v) return;
    if (shouldLoadRemote && typeof window.clarity === 'function') {
      try {
        window.clarity('set', k, v);
      } catch (_) {}
    }
    if (debugMode) {
      console.info('[RFID Clarity set]', k, '=', v);
    }
  }

  function cEvent(name) {
    var n = String(name || '').trim();
    if (!n) return;
    if (shouldLoadRemote && typeof window.clarity === 'function') {
      try {
        window.clarity('event', n);
      } catch (_) {}
    }
    if (debugMode) {
      console.info('[RFID Clarity event]', n);
    }
  }

  var ctx = cfg.ctx && typeof cfg.ctx === 'object' ? cfg.ctx : {};
  var ev = cfg.events && typeof cfg.events === 'object' ? cfg.events : {};

  // 1. Page context custom tags
  if (ev.pageContextTags !== false) {
    if (ctx.lang) cSet('lang', ctx.lang);
    if (ctx.pageType) cSet('page_type', ctx.pageType);
    if (ctx.slug) cSet('page_slug', ctx.slug);
    if (ctx.translationKey) cSet('content_key', ctx.translationKey);
    if (ctx.sku) cSet('catalog_sku', ctx.sku);
    if (ctx.brand) cSet('catalog_brand', ctx.brand);
    if (ctx.catalogType) cSet('catalog_type', ctx.catalogType);
    if (Array.isArray(ctx.categories) && ctx.categories.length > 0) {
      cSet('category', ctx.categories[0]);
    }
    var scheme = document.documentElement.dataset.scheme;
    if (scheme) cSet('theme', scheme);
  }

  var DOC_EXT_RE = /\.(pdf|zip|step|stp|igs|iges|dwg|dxf|doc|docx|csv)(?:[?#].*)?$/i;

  // 2 & 3. Click behavioral delegation: datasheets, messengers, inquiry CTA, related articles, gallery, lang switch
  document.addEventListener(
    'click',
    function (e) {
      var target = e.target;
      if (!target || typeof target.closest !== 'function') return;

      var anchor = target.closest('a');
      if (anchor) {
        var href = String(anchor.getAttribute('href') || '').trim();
        var lowerHref = href.toLowerCase();

        // Datasheet / technical file downloads
        if (ev.datasheetDownloads !== false) {
          var isDocRow = anchor.classList.contains('rfid-cat-doc-row') || anchor.classList.contains('kg-doc-link');
          if (isDocRow || DOC_EXT_RE.test(lowerHref)) {
            var fileName = href.split('?')[0].split('#')[0].split('/').pop() || href;
            var kindEl = anchor.querySelector('.rfid-cat-doc-row__kind');
            var docKind = kindEl ? kindEl.textContent.trim() : 'file';
            cSet('last_doc_file', fileName);
            cSet('last_doc_type', docKind);
            if (ctx.sku) cSet('last_doc_sku', ctx.sku);
            cEvent('datasheet_download');
          }
        }

        // Messengers, Email, Phone & Commercial Inquiry CTA
        if (ev.messengerAndInquiryClicks !== false) {
          if (lowerHref.indexOf('t.me/') !== -1 || lowerHref.indexOf('telegram.me/') !== -1) {
            cSet('lead_channel', 'telegram');
            cSet('lead_source_page', ctx.sku || ctx.slug || ctx.pageType || pathname);
            cEvent('lead_telegram');
          } else if (lowerHref.indexOf('wa.me/') !== -1 || lowerHref.indexOf('whatsapp.com/') !== -1) {
            cSet('lead_channel', 'whatsapp');
            cSet('lead_source_page', ctx.sku || ctx.slug || ctx.pageType || pathname);
            cEvent('lead_whatsapp');
          } else if (lowerHref.indexOf('mailto:') === 0) {
            var inCatalogCta = Boolean(anchor.closest('.rfid-cat-commercial__actions'));
            cSet('lead_channel', inCatalogCta ? 'catalog_inquiry' : 'email');
            cSet('lead_source_page', ctx.sku || ctx.slug || ctx.pageType || pathname);
            cEvent(inCatalogCta ? 'catalog_inquiry' : 'lead_email');
          } else if (lowerHref.indexOf('tel:') === 0) {
            cSet('lead_channel', 'phone');
            cSet('lead_source_page', ctx.sku || ctx.slug || ctx.pageType || pathname);
            cEvent('lead_phone');
          }
        }

        // Engagement: linked engineering reviews & language badges
        if (ev.scrollDepthAndEngagement !== false) {
          if (anchor.classList.contains('rfid-cat-article-card')) {
            cSet('related_target', href);
            cEvent('related_article_click');
          } else if (anchor.classList.contains('translation-badge')) {
            var codeEl = anchor.querySelector('.translation-badge__code');
            cSet('target_lang', codeEl ? codeEl.textContent.trim().toLowerCase() : href);
            cEvent('language_switch');
          }
        }
      }

      // Catalog gallery thumbnails
      if (ev.scrollDepthAndEngagement !== false && target.closest('.rfid-cat-thumb')) {
        cEvent('catalog_gallery_view');
      }

      // Catalog filter tabs & brand chips
      if (ev.catalogFiltersAndSearch !== false) {
        var typeBtn = target.closest('.rfid-cat-tab[data-type]');
        if (typeBtn) {
          cSet('filter_type', typeBtn.getAttribute('data-type') || 'all');
          cEvent('catalog_filter_type');
        }
        var brandBtn = target.closest('.rfid-cat-brand-btn[data-brand], .rfid-cat-card__brand[data-filter-brand]');
        if (brandBtn) {
          var brandVal = brandBtn.getAttribute('data-brand') || brandBtn.getAttribute('data-filter-brand') || 'all';
          cSet('filter_brand', brandVal);
          cEvent('catalog_filter_brand');
        }
      }
    },
    true
  );

  // Language dropdown switch
  if (ev.scrollDepthAndEngagement !== false) {
    var langSelect = document.getElementById('language-select');
    if (langSelect) {
      langSelect.addEventListener('change', function () {
        if (this.value) {
          cSet('target_lang', this.value);
          cEvent('language_switch');
        }
      });
    }
  }

  // 4. Catalog search debounce & empty-search detection
  if (ev.catalogFiltersAndSearch !== false) {
    var catInput = document.getElementById('catSearchInput');
    if (catInput) {
      var searchTimer = null;
      catInput.addEventListener('input', function () {
        if (searchTimer) clearTimeout(searchTimer);
        searchTimer = setTimeout(function () {
          var q = String(catInput.value || '').trim().slice(0, 60);
          if (q.length < 2) return;
          cSet('catalog_search_query', q);
          var noMatch = document.getElementById('catNoMatch');
          var isEmpty = Boolean(noMatch && noMatch.style.display === 'block');
          cEvent(isEmpty ? 'catalog_search_empty' : 'catalog_search');
        }, 700);
      });
    }

    // Main site search page check
    if (ctx.pageType === 'search') {
      try {
        var sq = new URLSearchParams(window.location.search || '').get('keyword') || '';
        sq = sq.trim().slice(0, 60);
        if (sq) {
          cSet('site_search_query', sq);
          var hasHits = document.querySelectorAll('.article-list--compact article, .article-list article').length > 0;
          cEvent(hasHits ? 'site_search' : 'site_search_empty');
        }
      } catch (_) {}
    }
  }

  // 5. Scroll depth (50% / 90%) & copy technical specs/formulas/code
  if (ev.scrollDepthAndEngagement !== false) {
    var trackScrollPage =
      ctx.pageType === 'article' ||
      ctx.pageType === 'catalog_item' ||
      ctx.pageType === 'home' ||
      ctx.pageType === 'rfid_u' ||
      ctx.pageType === 'catalog_list';

    if (trackScrollPage) {
      var sent50 = false;
      var sent90 = false;
      var scrollTicking = false;

      function checkScroll() {
        scrollTicking = false;
        var docEl = document.documentElement;
        var scrollTop = window.scrollY || docEl.scrollTop || 0;
        var total = Math.max(docEl.scrollHeight || 0, document.body ? document.body.scrollHeight : 0) - window.innerHeight;
        if (total <= 120) return;
        var ratio = scrollTop / total;
        if (!sent50 && ratio >= 0.5) {
          sent50 = true;
          cEvent('scroll_50');
        }
        if (!sent90 && ratio >= 0.9) {
          sent90 = true;
          cEvent('scroll_90');
        }
      }

      window.addEventListener(
        'scroll',
        function () {
          if (sent50 && sent90) return;
          if (!scrollTicking) {
            scrollTicking = true;
            window.requestAnimationFrame(checkScroll);
          }
        },
        { passive: true }
      );
    }

    document.addEventListener('copy', function () {
      try {
        var sel = window.getSelection ? String(window.getSelection() || '').trim() : '';
        if (sel.length < 12) return;
        var node = window.getSelection().anchorNode;
        var el = node && node.nodeType === 3 ? node.parentElement : node;
        if (el && typeof el.closest === 'function' && el.closest('.article-content, .rfid-cat-specs-wrap, pre, code')) {
          cEvent('copy_technical_text');
        }
      } catch (_) {}
    });
  }

  if (ev.messengerAndInquiryClicks !== false) {
    document.addEventListener('rfid:contact-open', function () {
      cSet('lead_channel', 'contact_form');
      cSet('lead_source_page', ctx.sku || ctx.slug || ctx.pageType || pathname);
      cEvent('lead_contact_form_open');
    });
    document.addEventListener('rfid:contact-submit', function () {
      cSet('lead_channel', 'contact_form');
      cSet('lead_source_page', ctx.sku || ctx.slug || ctx.pageType || pathname);
      cEvent('lead_contact_form_submit');
    });
  }
})();
