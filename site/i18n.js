(function () {
  var STORAGE_KEY = 'appuploader_site_lang';
  var SUPPORTED = ['zh-CN', 'en-US'];

  function normalize(raw) {
    if (!raw || typeof raw !== 'string') return null;
    var s = raw.trim().toLowerCase();
    if (s === 'zh' || s.indexOf('zh-') === 0 || s === 'zh_cn') return 'zh-CN';
    if (s === 'en' || s.indexOf('en-') === 0 || s === 'en_us') return 'en-US';
    return null;
  }

  function detectInitial() {
    try {
      var params = new URLSearchParams(window.location.search);
      var fromUrl = normalize(params.get('lang'));
      if (fromUrl) return fromUrl;
    } catch (e) {}
    try {
      var saved = normalize(window.localStorage.getItem(STORAGE_KEY));
      if (saved) return saved;
    } catch (e) {}
    var nav = normalize(navigator.language || (navigator.languages && navigator.languages[0]) || '');
    return nav || 'zh-CN';
  }

  function getDict() {
    return window.SITE_I18N || {};
  }

  function lookup(lang, key) {
    var dict = getDict()[lang];
    if (!dict) return undefined;
    return dict[key];
  }

  function apply(lang) {
    var resolved = SUPPORTED.indexOf(lang) >= 0 ? lang : 'zh-CN';
    document.documentElement.lang = resolved;

    var title = lookup(resolved, '_title');
    if (title) document.title = title;

    var desc = lookup(resolved, '_description');
    if (desc) {
      var meta = document.querySelector('meta[name="description"]');
      if (meta) meta.setAttribute('content', desc);
    }

    var textNodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < textNodes.length; i++) {
      var el = textNodes[i];
      var val = lookup(resolved, el.getAttribute('data-i18n'));
      if (typeof val === 'string') el.textContent = val;
    }

    var htmlNodes = document.querySelectorAll('[data-i18n-html]');
    for (var j = 0; j < htmlNodes.length; j++) {
      var hel = htmlNodes[j];
      var hval = lookup(resolved, hel.getAttribute('data-i18n-html'));
      if (typeof hval === 'string') hel.innerHTML = hval;
    }

    var langBlocks = document.querySelectorAll('[data-lang]');
    for (var k = 0; k < langBlocks.length; k++) {
      var block = langBlocks[k];
      block.hidden = block.getAttribute('data-lang') !== resolved;
    }

    var buttons = document.querySelectorAll('[data-set-lang]');
    for (var m = 0; m < buttons.length; m++) {
      var btn = buttons[m];
      var active = btn.getAttribute('data-set-lang') === resolved;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    }

    var badges = document.querySelectorAll('ms-store-badge');
    for (var b = 0; b < badges.length; b++) {
      badges[b].setAttribute('language', resolved === 'en-US' ? 'en-us' : 'zh-cn');
    }

    var storeBadges = document.querySelectorAll('ms-store-badge');
    var badgeLang = resolved === 'en-US' ? 'en-us' : 'zh-cn';
    for (var n = 0; n < storeBadges.length; n++) {
      storeBadges[n].setAttribute('language', badgeLang);
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, resolved);
    } catch (e) {}

    window.SiteI18n.current = resolved;
  }

  function resolveHashTarget(lang) {
    var hash = window.location.hash;
    if (!hash || hash.length < 2) return;
    var id = hash.slice(1);
    var el = document.getElementById(id);
    if (el && !el.closest('[data-lang][hidden]')) return;
    var altId = lang === 'en-US' ? (id.endsWith('-en') ? id : id + '-en') : id.replace(/-en$/, '');
    var alt = document.getElementById(altId);
    if (alt && !alt.closest('[data-lang][hidden]')) {
      alt.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
  }

  function bind() {
    var buttons = document.querySelectorAll('[data-set-lang]');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', function () {
        apply(this.getAttribute('data-set-lang'));
      });
    }
    window.addEventListener('hashchange', function () {
      resolveHashTarget(window.SiteI18n.current);
    });
  }

  window.SiteI18n = {
    current: 'zh-CN',
    apply: apply
  };

  function init() {
    bind();
    apply(detectInitial());
    resolveHashTarget(window.SiteI18n.current);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
