(function () {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  var CONTACT_EMAIL = 'info@rfid.org.ua';

  var I18N = {
    uk: {
      tip: 'Написати нам',
      toTop: 'Нагору',
      eyebrow: 'ПРЯМИЙ ЗАПИТ · RFID UKRAINE',
      title: 'Надіслати запит або лист',
      sub: 'Опишіть задачу з RFID / UHF / NFC або обладнання — відповімо на пошту чи в месенджер.',
      nameLabel: "Ваше ім'я",
      namePlaceholder: 'Олександр / Компанія',
      contactLabel: 'Email або месенджер для відповіді *',
      contactPlaceholder: 'name@company.com або @telegram / +380...',
      msgLabel: 'Повідомлення *',
      msgPlaceholder: 'Яке обладнання, частота або інтеграція вас цікавить?',
      submit: 'Надіслати запит',
      sending: 'Надсилаємо...',
      ok: 'Запит надіслано! Дякуємо — ми відповімо найближчим часом.',
      errRequired: 'Будь ласка, вкажіть контакт для відповіді та текст повідомлення.',
      errSend: 'Не вдалося надіслати автоматично. Натисніть «Відкрити в пошті» нижче.',
      copyEmail: 'Копіювати email',
      copied: 'Скопійовано!',
      openMail: 'Відкрити в пошті',
      contextPrefix: 'Сторінка: ',
      topicPrefix: 'Запит: ',
      close: 'Закрити',
    },
    ru: {
      tip: 'Написать нам',
      toTop: 'Наверх',
      eyebrow: 'ПРЯМОЙ ЗАПРОС · RFID UKRAINE',
      title: 'Отправить запрос или письмо',
      sub: 'Опишите задачу по RFID / UHF / NFC или оборудованию — ответим на почту или в мессенджер.',
      nameLabel: 'Ваше имя',
      namePlaceholder: 'Александр / Компания',
      contactLabel: 'Email или мессенджер для ответа *',
      contactPlaceholder: 'name@company.com или @telegram / +380...',
      msgLabel: 'Сообщение *',
      msgPlaceholder: 'Какое оборудование, частота или интеграция вас интересует?',
      submit: 'Отправить запрос',
      sending: 'Отправляем...',
      ok: 'Запрос отправлен! Спасибо — мы ответим в ближайшее время.',
      errRequired: 'Пожалуйста, укажите контакт для ответа и текст сообщения.',
      errSend: 'Не удалось отправить автоматически. Нажмите «Открыть в почте» ниже.',
      copyEmail: 'Копировать email',
      copied: 'Скопировано!',
      openMail: 'Открыть в почте',
      contextPrefix: 'Страница: ',
      topicPrefix: 'Запрос: ',
      close: 'Закрити',
    },
    en: {
      tip: 'Write to us',
      toTop: 'Back to top',
      eyebrow: 'DIRECT INQUIRY · RFID UKRAINE',
      title: 'Send an engineering inquiry',
      sub: 'Describe your RFID / UHF / NFC requirement or hardware question — we will reply by email or messenger.',
      nameLabel: 'Your name',
      namePlaceholder: 'Alex / Company',
      contactLabel: 'Reply email or messenger *',
      contactPlaceholder: 'name@company.com or @telegram / phone',
      msgLabel: 'Message *',
      msgPlaceholder: 'Which reader, tag, antenna or integration are you looking for?',
      submit: 'Send inquiry',
      sending: 'Sending...',
      ok: 'Inquiry sent! Thank you — we will get back to you shortly.',
      errRequired: 'Please enter your reply contact and message.',
      errSend: 'Could not submit automatically. Use "Open in mail app" below.',
      copyEmail: 'Copy email',
      copied: 'Copied!',
      openMail: 'Open in mail app',
      contextPrefix: 'Page: ',
      topicPrefix: 'Topic: ',
      close: 'Close',
    },
    pl: { tip: 'Napisz do nas', toTop: 'Do góry', title: 'Wyślij zapytanie', submit: 'Wyślij zapytanie', copyEmail: 'Kopiuj email', openMail: 'Otwórz pocztę', contextPrefix: 'Strona: ' },
    de: { tip: 'Schreiben Sie uns', toTop: 'Nach oben', title: 'Anfrage senden', submit: 'Anfrage senden', copyEmail: 'E-Mail kopieren', openMail: 'Mail-App öffnen', contextPrefix: 'Seite: ' },
    fr: { tip: 'Écrivez-nous', toTop: 'Haut de page', title: 'Envoyer une demande', submit: 'Envoyer', copyEmail: 'Copier l’e-mail', openMail: 'Ouvrir messagerie', contextPrefix: 'Page : ' },
    es: { tip: 'Escríbenos', toTop: 'Arriba', title: 'Enviar consulta', submit: 'Enviar consulta', copyEmail: 'Copiar email', openMail: 'Abrir correo', contextPrefix: 'Página: ' },
    it: { tip: 'Scrivici', toTop: 'Torna su', title: 'Invia richiesta', submit: 'Invia richiesta', copyEmail: 'Copia email', openMail: 'Apri email', contextPrefix: 'Pagina: ' },
    pt: { tip: 'Escreva-nos', toTop: 'Topo', title: 'Enviar pedido', submit: 'Enviar pedido', copyEmail: 'Copiar email', openMail: 'Abrir email', contextPrefix: 'Página: ' },
    nl: { tip: 'Schrijf ons', toTop: 'Naar boven', title: 'Aanvraag sturen', submit: 'Verzenden', copyEmail: 'E-mail kopiëren', openMail: 'Open mail-app', contextPrefix: 'Pagina: ' },
    sv: { tip: 'Skriv till oss', toTop: 'Till toppen', title: 'Skicka förfrågan', submit: 'Skicka', copyEmail: 'Kopiera e-post', openMail: 'Öppna e-post', contextPrefix: 'Sida: ' },
    no: { tip: 'Skriv til oss', toTop: 'Til toppen', title: 'Send forespørsel', submit: 'Send', copyEmail: 'Kopier e-post', openMail: 'Åpne e-post', contextPrefix: 'Side: ' },
    fi: { tip: 'Kirjoita meille', toTop: 'Ylös', title: 'Lähetä tiedustelu', submit: 'Lähetä', copyEmail: 'Kopioi sähköposti', openMail: 'Avaa sähköposti', contextPrefix: 'Sivu: ' },
    et: { tip: 'Kirjuta meile', toTop: 'Üles', title: 'Saada päring', submit: 'Saada', copyEmail: 'Kopeeri e-post', openMail: 'Ava e-post', contextPrefix: 'Leht: ' },
    lt: { tip: 'Parašykite mums', toTop: 'Į viršų', title: 'Siųsti užklausą', submit: 'Siųsti', copyEmail: 'Kopijuoti el. paštą', openMail: 'Atidaryti paštą', contextPrefix: 'Puslapis: ' },
    ro: { tip: 'Scrie-ne', toTop: 'Sus', title: 'Trimite solicitare', submit: 'Trimite', copyEmail: 'Copiază email', openMail: 'Deschide email', contextPrefix: 'Pagină: ' },
    cs: { tip: 'Napište nám', toTop: 'Nahoru', title: 'Odeslat poptávku', submit: 'Odeslat', copyEmail: 'Kopírovat e-mail', openMail: 'Otevřít e-mail', contextPrefix: 'Stránka: ' },
    sk: { tip: 'Napíšte nám', toTop: 'Hore', title: 'Odoslať dopyt', submit: 'Odoslať', copyEmail: 'Kopírovať e-mail', openMail: 'Otvoriť e-mail', contextPrefix: 'Stránka: ' },
    hu: { tip: 'Írjon nekünk', toTop: 'Vissza a tetejére', title: 'Ajánlatkérés küldése', submit: 'Küldés', copyEmail: 'E-mail másolása', openMail: 'Levelező megnyitása', contextPrefix: 'Oldal: ' },
    bg: { tip: 'Пишете ни', toTop: 'Нагоре', title: 'Изпратете запитване', submit: 'Изпрати', copyEmail: 'Копирай имейл', openMail: 'Отвори поща', contextPrefix: 'Страница: ' },
  };

  function getLang() {
    var ctxLang = window.__RFID_ANALYTICS__ && window.__RFID_ANALYTICS__.ctx && window.__RFID_ANALYTICS__.ctx.lang;
    var raw = String(ctxLang || document.documentElement.lang || 'en').toLowerCase().slice(0, 2);
    return raw === 'ua' ? 'uk' : raw;
  }

  function t() {
    var lang = getLang();
    var base = lang === 'uk' || lang === 'ru' ? I18N[lang] : I18N.en;
    var extra = I18N[lang] || {};
    var merged = {};
    var k;
    for (k in base) merged[k] = base[k];
    for (k in extra) merged[k] = extra[k];
    return merged;
  }

  var activeSubjectOverride = '';

  function getPageContext() {
    var ctx = (window.__RFID_ANALYTICS__ && window.__RFID_ANALYTICS__.ctx) || {};
    var title = '';
    var h1 = document.querySelector('h1');
    if (h1 && h1.textContent) title = h1.textContent.trim();
    if (!title) title = document.title || '';
    var utmSource = '';
    try {
      utmSource = new URLSearchParams(window.location.search || '').get('utm_source') || '';
    } catch (_) {}
    var sku = String(ctx.sku || '').trim();
    var subject = activeSubjectOverride || '';
    return {
      url: window.location.href,
      title: (subject || title).slice(0, 140),
      lang: getLang(),
      sku: sku || subject.slice(0, 120),
      utmSource: utmSource.slice(0, 80),
      subject: subject,
    };
  }

  function emitTelemetry(eventName, detail) {
    try {
      document.dispatchEvent(new CustomEvent(eventName, { detail: detail || {} }));
    } catch (_) {}
  }

  function applyTipLabels() {
    var tr = t();
    var tip = document.querySelector('[data-rfid-contact-tip]');
    if (tip && tr.tip) tip.textContent = tr.tip;
    var trigger = document.getElementById('rfid-contact-trigger');
    if (trigger && tr.tip) {
      trigger.setAttribute('title', tr.tip + ' · ' + CONTACT_EMAIL);
      trigger.setAttribute('aria-label', tr.tip);
    }
    var topTip = document.querySelector('[data-rfid-top-tip]');
    if (topTip && tr.toTop) topTip.textContent = tr.toTop;
    var topBtn = document.getElementById('rfid-scroll-top');
    if (topBtn && tr.toTop) {
      topBtn.setAttribute('title', tr.toTop);
      topBtn.setAttribute('aria-label', tr.toTop);
    }
  }

  var modalEl = null;

  function buildMailtoHref(nameVal, contactVal, msgVal) {
    var ctx = getPageContext();
    var subject = ctx.subject || (ctx.sku ? '[' + ctx.sku + '] ' : '') + (ctx.title || 'RFID Ukraine Inquiry');
    var lines = [];
    if (msgVal) lines.push(msgVal);
    lines.push('');
    if (nameVal) lines.push('Name: ' + nameVal);
    if (contactVal) lines.push('Reply to: ' + contactVal);
    lines.push('Page: ' + ctx.url);
    return (
      'mailto:' +
      CONTACT_EMAIL +
      '?subject=' +
      encodeURIComponent(subject.slice(0, 120)) +
      '&body=' +
      encodeURIComponent(lines.join('\n'))
    );
  }

  function refreshModalContext() {
    if (!modalEl) return;
    var tr = t();
    var ctx = getPageContext();
    var ctxEl = document.getElementById('rfid-contact-ctx');
    if (ctxEl) {
      if (ctx.subject) {
        ctxEl.textContent = tr.topicPrefix + ctx.subject;
      } else {
        ctxEl.textContent = tr.contextPrefix + (ctx.sku ? '[' + ctx.sku + '] ' : '') + ctx.title;
      }
    }
    var nameInput = document.getElementById('rfid-cf-name');
    var contactInput = document.getElementById('rfid-cf-contact');
    var msgInput = document.getElementById('rfid-cf-msg');
    var mailtoLink = document.getElementById('rfid-contact-mailto');
    if (mailtoLink && nameInput && contactInput && msgInput) {
      mailtoLink.href = buildMailtoHref(nameInput.value.trim(), contactInput.value.trim(), msgInput.value.trim());
    }
  }

  function ensureModal() {
    if (modalEl) return modalEl;
    var tr = t();

    var wrap = document.createElement('div');
    wrap.id = 'rfid-contact-modal';
    wrap.className = 'rfid-contact-modal';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.setAttribute('aria-labelledby', 'rfid-contact-title');

    wrap.innerHTML =
      '<div class="rfid-contact-modal__dialog">' +
      '  <div class="rfid-contact-modal__head">' +
      '    <div>' +
      '      <div class="rfid-contact-modal__eyebrow">' + tr.eyebrow + '</div>' +
      '      <h3 class="rfid-contact-modal__title" id="rfid-contact-title">' + tr.title + '</h3>' +
      '      <p class="rfid-contact-modal__sub">' + tr.sub + '</p>' +
      '    </div>' +
      '    <button type="button" class="rfid-contact-modal__close" id="rfid-contact-close" aria-label="' + tr.close + '">&times;</button>' +
      '  </div>' +
      '  <div class="rfid-contact-modal__ctx" id="rfid-contact-ctx"></div>' +
      '  <form class="rfid-contact-form" id="rfid-contact-form" novalidate>' +
      '    <input type="text" name="bot-field" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px;opacity:0;height:0;width:0;" />' +
      '    <div class="rfid-contact-field">' +
      '      <label for="rfid-cf-name">' + tr.nameLabel + '</label>' +
      '      <input id="rfid-cf-name" name="name" type="text" maxlength="100" placeholder="' + tr.namePlaceholder + '" />' +
      '    </div>' +
      '    <div class="rfid-contact-field">' +
      '      <label for="rfid-cf-contact">' + tr.contactLabel + '</label>' +
      '      <input id="rfid-cf-contact" name="contact" type="text" maxlength="140" required placeholder="' + tr.contactPlaceholder + '" />' +
      '    </div>' +
      '    <div class="rfid-contact-field">' +
      '      <label for="rfid-cf-msg">' + tr.msgLabel + '</label>' +
      '      <textarea id="rfid-cf-msg" name="message" maxlength="3000" required placeholder="' + tr.msgPlaceholder + '"></textarea>' +
      '    </div>' +
      '    <div class="rfid-contact-status" id="rfid-contact-status" aria-live="polite"></div>' +
      '    <button type="submit" class="rfid-contact-submit" id="rfid-contact-submit">' + tr.submit + '</button>' +
      '  </form>' +
      '  <div class="rfid-contact-modal__alt">' +
      '    <button type="button" class="rfid-contact-alt-btn" id="rfid-contact-copy">' + tr.copyEmail + ': ' + CONTACT_EMAIL + '</button>' +
      '    <a class="rfid-contact-alt-btn" id="rfid-contact-mailto" href="mailto:' + CONTACT_EMAIL + '">' + tr.openMail + ' &rarr;</a>' +
      '  </div>' +
      '</div>';

    document.body.appendChild(wrap);
    modalEl = wrap;
    refreshModalContext();

    var formEl = document.getElementById('rfid-contact-form');
    var nameInput = document.getElementById('rfid-cf-name');
    var contactInput = document.getElementById('rfid-cf-contact');
    var msgInput = document.getElementById('rfid-cf-msg');
    var statusEl = document.getElementById('rfid-contact-status');
    var submitBtn = document.getElementById('rfid-contact-submit');
    var copyBtn = document.getElementById('rfid-contact-copy');

    nameInput.addEventListener('input', refreshModalContext);
    contactInput.addEventListener('input', refreshModalContext);
    msgInput.addEventListener('input', refreshModalContext);

    document.getElementById('rfid-contact-close').addEventListener('click', closeModal);
    wrap.addEventListener('click', function (e) {
      if (e.target === wrap) closeModal();
    });

    copyBtn.addEventListener('click', function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(CONTACT_EMAIL).then(function () {
          copyBtn.textContent = tr.copied + ' (' + CONTACT_EMAIL + ')';
          setTimeout(function () {
            copyBtn.textContent = tr.copyEmail + ': ' + CONTACT_EMAIL;
          }, 2200);
        });
      }
    });

    formEl.addEventListener('submit', function (e) {
      e.preventDefault();
      statusEl.className = 'rfid-contact-status';
      statusEl.textContent = '';

      var contactVal = contactInput.value.trim();
      var msgVal = msgInput.value.trim();
      var nameVal = nameInput.value.trim();
      var botVal = (formEl.querySelector('input[name="bot-field"]') || {}).value || '';

      if (!contactVal || !msgVal) {
        statusEl.className = 'rfid-contact-status is-err';
        statusEl.textContent = tr.errRequired;
        (!contactVal ? contactInput : msgInput).focus();
        return;
      }

      var curCtx = getPageContext();
      var host = String(window.location.hostname || '').toLowerCase();
      var isLocalPreview =
        !host ||
        host === 'localhost' ||
        host === '127.0.0.1' ||
        host.endsWith('.run.app');

      submitBtn.disabled = true;
      submitBtn.textContent = tr.sending;

      var reqPromise;
      if (isLocalPreview) {
        reqPromise = fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: nameVal,
            contact: contactVal,
            message: msgVal,
            pageUrl: curCtx.url,
            pageTitle: curCtx.title,
            pageLang: curCtx.lang,
            pageSku: curCtx.sku,
            utmSource: curCtx.utmSource,
            botField: botVal,
          }),
        }).then(function (r) {
          if (!r.ok) throw new Error('HTTP ' + r.status);
          return r.json();
        });
      } else {
        var params = new URLSearchParams();
        params.set('form-name', 'rfid-inquiry');
        params.set('name', nameVal);
        params.set('contact', contactVal);
        params.set('message', msgVal);
        params.set('page_url', curCtx.url);
        params.set('page_title', curCtx.title);
        params.set('page_lang', curCtx.lang);
        params.set('page_sku', curCtx.sku);
        params.set('utm_source', curCtx.utmSource);
        params.set('bot-field', botVal);

        reqPromise = fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: params.toString(),
        }).then(function (r) {
          if (!r.ok) throw new Error('HTTP ' + r.status);
          return { ok: true };
        });
      }

      reqPromise
        .then(function () {
          statusEl.className = 'rfid-contact-status is-ok';
          statusEl.textContent = tr.ok;
          emitTelemetry('rfid:contact-submit', { lang: curCtx.lang, sku: curCtx.sku });
          formEl.reset();
          refreshModalContext();
        })
        .catch(function () {
          statusEl.className = 'rfid-contact-status is-err';
          statusEl.textContent = tr.errSend;
        })
        .finally(function () {
          submitBtn.disabled = false;
          submitBtn.textContent = tr.submit;
        });
    });

    return wrap;
  }

  function openModal(subjectOverride) {
    activeSubjectOverride = typeof subjectOverride === 'string' ? subjectOverride.trim() : '';
    var modal = ensureModal();
    var statusEl = document.getElementById('rfid-contact-status');
    if (statusEl) {
      statusEl.className = 'rfid-contact-status';
      statusEl.textContent = '';
    }
    refreshModalContext();
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    var ctx = getPageContext();
    emitTelemetry('rfid:contact-open', { lang: ctx.lang, sku: ctx.sku });
    setTimeout(function () {
      var target = document.getElementById('rfid-cf-contact');
      if (target) target.focus();
    }, 40);
  }

  function closeModal() {
    if (!modalEl) return;
    modalEl.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function extractSubjectFromMailto(href) {
    try {
      var idx = href.indexOf('?');
      if (idx === -1) return '';
      var qs = new URLSearchParams(href.slice(idx + 1));
      return String(qs.get('subject') || '').trim();
    } catch (_) {
      return '';
    }
  }

  function initScrollTop() {
    var topBtn = document.getElementById('rfid-scroll-top');
    if (!topBtn) return;
    var ticking = false;

    function updateVisibility() {
      ticking = false;
      var y = window.scrollY || document.documentElement.scrollTop || 0;
      topBtn.classList.toggle('is-visible', y > 420);
    }

    window.addEventListener(
      'scroll',
      function () {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(updateVisibility);
        }
      },
      { passive: true }
    );

    topBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    updateVisibility();
  }

  function init() {
    applyTipLabels();
    initScrollTop();

    var trigger = document.getElementById('rfid-contact-trigger');
    if (trigger) {
      trigger.addEventListener('click', function () {
        openModal('');
      });
    }

    // Upgrade CTA mailto buttons (Catalog Inquiry, RFID-U Pilot, Showcase CTA) to open our working modal
    document.addEventListener('click', function (e) {
      var target = e.target;
      if (!target || typeof target.closest !== 'function') return;
      if (target.closest('#rfid-contact-modal')) return;
      var ctaAnchor = target.closest(
        '.rfid-cat-commercial__actions a[href^="mailto:"], a.rfidu-btn[href^="mailto:"], a.sc-btn[href^="mailto:"], .sc-cta-box a[href^="mailto:"], [data-rfid-contact]'
      );
      if (!ctaAnchor) return;
      e.preventDefault();
      var href = String(ctaAnchor.getAttribute('href') || '');
      var subj = extractSubjectFromMailto(href) || ctaAnchor.getAttribute('data-rfid-subject') || '';
      openModal(subj);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modalEl && modalEl.classList.contains('is-open')) {
        closeModal();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
