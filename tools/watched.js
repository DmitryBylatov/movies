const DATA = __DATA__;
const APP_VERSION = '__APP_VERSION__';

(function () {
  const grid = document.getElementById('grid');
  const pagerTop = document.getElementById('pagerTop');
  const pagerBottom = document.getElementById('pagerBottom');
  const empty = document.getElementById('empty');
  const countLabel = document.getElementById('countLabel');
  const watchedCountEl = document.getElementById('watchedCount');
  const waitlistCountEl = document.getElementById('waitlistCount');
  const goodCountEl = document.getElementById('goodCount');
  const trashCountEl = document.getElementById('trashCount');
  const searchInput = document.getElementById('searchInput');
  const sortSelect = document.getElementById('sortSelect');
  const randomBtn = document.getElementById('randomBtn');
  const randomBtn2 = document.getElementById('randomBtn2');
  const resetBtn = document.getElementById('resetBtn');
  const modal = document.getElementById('modal');
  const closeBtn = document.getElementById('closeBtn');
  const rerollBtn = document.getElementById('rerollBtn');
  const mTitle = document.getElementById('mTitle');
  const mOrig = document.getElementById('mOrig');
  const mNote = document.getElementById('mNote');
  const mMeta = document.getElementById('mMeta');
  const mDesc = document.getElementById('mDesc');
  const mCredits = document.getElementById('mCredits');
  const mPoster = document.getElementById('mPoster');
  const mLink = document.getElementById('mLink');
  const mEyebrow = document.getElementById('mEyebrow');
  const mWatch = document.getElementById('mWatch');
  const mWaitBtn = document.getElementById('mWaitBtn');
  const mGoodBtn = document.getElementById('mGoodBtn');
  const mTrashBtn = document.getElementById('mTrashBtn');
  const mRemoveBtn = document.getElementById('mRemoveBtn');
  const mCopy = document.getElementById('mCopy');
  const mQuickLinks = document.getElementById('mQuickLinks');
  const quickLinksEl = document.getElementById('quickLinks');
  const linkModal = document.getElementById('linkModal');
  const linkEyebrow = document.getElementById('linkEyebrow');
  const linkTitle = document.getElementById('linkTitle');
  const linkName = document.getElementById('linkName');
  const linkUrl = document.getElementById('linkUrl');
  const linkColor = document.getElementById('linkColor');
  const linkSwatches = document.getElementById('linkSwatches');
  const linkError = document.getElementById('linkError');
  const linkSave = document.getElementById('linkSave');
  const linkDelete = document.getElementById('linkDelete');
  const linkCancel = document.getElementById('linkCancel');
  const appVersionEl = document.getElementById('appVersion');
  const updateCheck = document.getElementById('updateCheck');
  const sharePdfBtn = document.getElementById('sharePdfBtn');
  const shareModal = document.getElementById('shareModal');
  const shareCategories = document.getElementById('shareCategories');
  const shareList = document.getElementById('shareList');
  const shareSelectionLabel = document.getElementById('shareSelectionLabel');
  const shareToggleAll = document.getElementById('shareToggleAll');
  const shareGenerate = document.getElementById('shareGenerate');
  const shareCancel = document.getElementById('shareCancel');
  const shareStatus = document.getElementById('shareStatus');
  const shareCountWatched = document.getElementById('shareCountWatched');
  const shareCountWaitlist = document.getElementById('shareCountWaitlist');
  const shareCountGood = document.getElementById('shareCountGood');
  const updateModal = document.getElementById('updateModal');
  const updateTitle = document.getElementById('updateTitle');
  const updateText = document.getElementById('updateText');
  const updateNotes = document.getElementById('updateNotes');
  const updateDownload = document.getElementById('updateDownload');
  const updateClose = document.getElementById('updateClose');
  const mWatchedView = document.getElementById('mWatchedView');
  const mWatchedViewText = document.getElementById('mWatchedViewText');
  const mWaitView = document.getElementById('mWaitView');
  const mWaitViewText = document.getElementById('mWaitViewText');
  const mGoodView = document.getElementById('mGoodView');
  const mGoodViewText = document.getElementById('mGoodViewText');
  const statFilms = document.getElementById('statFilms');
  const statSeries = document.getElementById('statSeries');
  const statCartoons = document.getElementById('statCartoons');
  const statAnime = document.getElementById('statAnime');
  const topCount = document.getElementById('topCount');
  const footerCount = document.getElementById('footerCount');
  const strip = document.getElementById('strip');
  const rollOverlay = document.getElementById('rollOverlay');
  const confirmModal = document.getElementById('confirmModal');
  const confirmTitle = document.getElementById('confirmTitle');
  const confirmText = document.getElementById('confirmText');
  const confirmOk = document.getElementById('confirmOk');
  const confirmCancel = document.getElementById('confirmCancel');
  const watchModal = document.getElementById('watchModal');
  const wTitle = document.getElementById('wTitle');
  const wOrig = document.getElementById('wOrig');
  const wKp = document.getElementById('wKp');
  const wScale = document.getElementById('wScale');
  const wHint = document.getElementById('wHint');
  const wNote = document.getElementById('wNote');
  const wSave = document.getElementById('wSave');
  const wRemove = document.getElementById('wRemove');
  const wCancel = document.getElementById('wCancel');
  const waitModal = document.getElementById('waitModal');
  const waitTitle = document.getElementById('waitTitle');
  const waitOrig = document.getElementById('waitOrig');
  const waitNote = document.getElementById('waitNote');
  const waitHint = document.getElementById('waitHint');
  const waitSave = document.getElementById('waitSave');
  const waitRemove = document.getElementById('waitRemove');
  const waitCancel = document.getElementById('waitCancel');
  const goodModal = document.getElementById('goodModal');
  const goodTitle = document.getElementById('goodTitle');
  const goodOrig = document.getElementById('goodOrig');
  const goodScores = document.getElementById('goodScores');
  const goodAvg = document.getElementById('goodAvg');
  const goodNote = document.getElementById('goodNote');
  const goodHint = document.getElementById('goodHint');
  const goodSave = document.getElementById('goodSave');
  const goodRemove = document.getElementById('goodRemove');
  const goodCancel = document.getElementById('goodCancel');
  const rain = document.getElementById('rain');
  const toast = document.getElementById('toast');
  const PAGE_SIZE = 20;
  const state = { filter: 'all', q: '', sort: 'year', page: 1 };
  let current = DATA.slice();
  let lastQueryKey = '';
  let lastPick = null;
  let lastFocus = null;
  let detailId = null;

  const LS_STATE = 'polka:watched';
  const LS_LINKS = 'polka:quick-links';
  const DEFAULT_LINK_COLOR = '#d8a45c';
  const STATUSES = ['watched', 'waitlist', 'good', 'trash'];
  const STATUS_TITLES = { watched: '«Просмотрено»', waitlist: '«Лист ожидания»', good: '«Годнота»', trash: '«Корзина»' };
  const STATUS_TARGETS = { watched: '«Просмотрено»', waitlist: '«Лист ожидания»', good: '«Годноту»', trash: '«Корзину»' };
  const STATUS_REMOVE_LABELS = { watched: 'из просмотренного', waitlist: 'из листа ожидания', good: 'из годноты' };
  const SHARE_CATEGORIES = {
    watched: { title: 'Просмотрено', file: 'watched' },
    waitlist: { title: 'Лист ожидания', file: 'waitlist' },
    good: { title: 'Годнота', file: 'good' },
  };
  const UPDATE_MANIFEST = 'https://raw.githubusercontent.com/DmitryBylatov/movies/main/downloads/polka-version.json';
  const GOOD_CRITERIA = [
    ['story', 'Сюжет'],
    ['characters', 'Персонажи'],
    ['visuals', 'Визуал'],
    ['atmosphere', 'Атмосфера'],
  ];
  const initial = loadState();
  let entries = initial.entries;
  let deleted = initial.deleted;
  let quickLinks = loadQuickLinks();
  let editingLinkSlot = -1;
  let shareChosen = new Set(['good']);
  let shareItems = [];
  let shareSelected = new Set();
  let pdfAssetsPromise = null;
  let confirmResolve = null;
  let rolling = false;
  let ratingTarget = null;
  let selectedRating = 0;
  let goodTarget = null;
  let goodValues = {};
  let toastTimer = 0;

  const isPersonal = (filter) => STATUSES.indexOf(filter) !== -1;
  const category = (f) => {
    if (f.genres.some((g) => /аниме/i.test(g))) return 'anime';
    if (f.genres.some((g) => /мультфильм|анимац/i.test(g))) return 'cartoon';
    return f.kind === 'series' ? 'series' : 'film';
  };
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmtRating = (r) => (r == null ? null : Number(r).toFixed(1).replace('.', ','));
  const plural = (n, forms) => {
    const a = Math.abs(n) % 100, b = a % 10;
    if (a > 10 && a < 20) return forms[2];
    if (b > 1 && b < 5) return forms[1];
    if (b === 1) return forms[0];
    return forms[2];
  };
  const kindLabel = (f) => {
    if (f.genres.some((g) => /аниме/i.test(g))) return f.kind === 'series' ? 'аниме-сериал' : 'аниме-фильм';
    if (f.genres.indexOf('короткометражка') !== -1) return 'короткий метр';
    if (f.genres.indexOf('мультфильм') !== -1) return f.kind === 'series' ? 'мультсериал' : 'мультфильм';
    return f.kind === 'series' ? 'сериал' : 'фильм';
  };
  const duration = (m) => {
    if (!m) return '';
    if (m < 60) return m + ' мин';
    const h = Math.floor(m / 60), mm = m % 60;
    return h + ' ч' + (mm ? ' ' + mm + ' мин' : '');
  };
  const haystack = (f) => [f.title, f.original, f.note, f.genres.join(' '), f.country.join(' '), f.director.join(' '), f.cast.join(' ')].join(' ').toLowerCase();
  const statusOf = (id) => entries[id]?.status || '';
  const countStatus = (status) => Object.values(entries).filter((e) => e.status === status).length;
  const goodAvgValue = (entry) => {
    if (!entry || entry.status !== 'good') return 0;
    const values = GOOD_CRITERIA.map(([key]) => Number(entry.scores?.[key]) || 0);
    return values.reduce((sum, v) => sum + v, 0) / GOOD_CRITERIA.length;
  };
  const goodAvgLabel = (entry) => goodAvgValue(entry).toFixed(1).replace('.', ',');

  function getStore(kind) {
    try {
      return kind === 'session' ? window.sessionStorage : window.localStorage;
    } catch {
      return null;
    }
  }
  function readStore(kind, key) {
    const store = getStore(kind);
    if (!store) return null;
    try { return store.getItem(key); } catch { return null; }
  }
  function writeStore(kind, key, value) {
    const store = getStore(kind);
    if (!store) return false;
    try { store.setItem(key, value); return true; } catch { return false; }
  }
  function safeParse(raw, fallback) {
    try { const v = JSON.parse(raw); return v && typeof v === 'object' ? v : fallback; } catch { return fallback; }
  }
  function normalizeLinkColor(value) {
    const color = String(value || '').trim();
    return /^#[0-9a-f]{6}$/i.test(color) ? color : DEFAULT_LINK_COLOR;
  }
  function hexLuminance(hex) {
    const value = normalizeLinkColor(hex).slice(1);
    const rgb = [0, 2, 4].map((i) => parseInt(value.slice(i, i + 2), 16) / 255);
    const linear = rgb.map((c) => (c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)));
    return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
  }
  function contrastRatio(a, b) {
    return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  }
  function linkInk(hex) {
    const luminance = hexLuminance(hex);
    const dark = '#15110b';
    const light = '#f8f1e5';
    return contrastRatio(luminance, hexLuminance(dark)) >= contrastRatio(luminance, hexLuminance(light)) ? dark : light;
  }
  function normalizeLinkUrl(value) {
    let url = String(value || '').trim();
    if (!url) return '';
    if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(url)) url = 'https://' + url;
    try {
      const parsed = new URL(url);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return '';
      return parsed.href;
    } catch {
      return '';
    }
  }
  function normalizeLink(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const url = normalizeLinkUrl(raw.url);
    if (!url) return null;
    const name = String(raw.name || '').trim().slice(0, 28) || new URL(url).hostname.replace(/^www\./, '');
    return { name, url, color: normalizeLinkColor(raw.color) };
  }
  function loadQuickLinks() {
    let parsed = safeParse(readStore('local', LS_LINKS), []);
    if (!Array.isArray(parsed)) parsed = [];
    return Array.from({ length: 4 }, (_, index) => normalizeLink(parsed[index]));
  }
  function saveQuickLinks() {
    writeStore('local', LS_LINKS, JSON.stringify(quickLinks));
  }
  function applyLinkVisual(el, link) {
    el.classList.toggle('is-empty', !link);
    el.classList.toggle('is-set', !!link);
    if (link) {
      el.style.setProperty('--link-color', link.color);
      el.style.setProperty('--link-ink', linkInk(link.color));
    } else {
      el.style.removeProperty('--link-color');
      el.style.removeProperty('--link-ink');
    }
  }
  function openLink(slot) {
    const link = quickLinks[slot];
    if (!link) return;
    window.open(link.url, '_blank', 'noopener');
  }
  function bindLinkButton(el, slot) {
    let timer = 0;
    let longPressed = false;
    const clear = () => {
      if (timer) { clearTimeout(timer); timer = 0; }
    };
    const start = (event) => {
      if (!quickLinks[slot]) return;
      if (event.button != null && event.button !== 0) return;
      longPressed = false;
      clear();
      timer = setTimeout(() => {
        timer = 0;
        longPressed = true;
        if (navigator.vibrate) navigator.vibrate(12);
        openLinkModal(slot);
      }, 650);
    };
    el.addEventListener('pointerdown', start);
    el.addEventListener('pointerup', clear);
    el.addEventListener('pointerleave', clear);
    el.addEventListener('pointercancel', clear);
    el.addEventListener('click', (event) => {
      if (longPressed) {
        event.preventDefault();
        longPressed = false;
        return;
      }
      if (quickLinks[slot]) openLink(slot);
      else openLinkModal(slot);
    });
    el.addEventListener('contextmenu', (event) => {
      if (!quickLinks[slot]) return;
      event.preventDefault();
      longPressed = true;
      openLinkModal(slot);
    });
  }
  function renderCardQuickLinks() {
    if (!mQuickLinks) return;
    mQuickLinks.innerHTML = '';
    const filled = quickLinks.map((link, index) => ({ link, index })).filter((item) => item.link);
    if (!filled.length) {
      mQuickLinks.hidden = true;
      return;
    }
    mQuickLinks.hidden = false;
    for (const { link, index } of filled) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'quick-chip is-custom';
      button.dataset.linkSlot = String(index);
      button.textContent = link.name;
      button.style.setProperty('--link-color', link.color);
      button.style.setProperty('--link-ink', linkInk(link.color));
      button.setAttribute('aria-label', 'Открыть ссылку «' + link.name + '». Удерживайте, чтобы изменить.');
      bindLinkButton(button, index);
      mQuickLinks.appendChild(button);
    }
  }
  function renderQuickLinks() {
    if (quickLinksEl) {
      quickLinksEl.querySelectorAll('[data-link-slot]').forEach((button) => {
        const slot = Number(button.dataset.linkSlot);
        const link = quickLinks[slot] || null;
        const label = button.querySelector('.quick-link-label');
        if (label) label.textContent = link ? link.name : 'Добавить ссылку';
        applyLinkVisual(button, link);
        button.setAttribute('aria-label', link
          ? 'Открыть ссылку «' + link.name + '». Удерживайте, чтобы изменить.'
          : 'Добавить быструю ссылку');
      });
    }
    renderCardQuickLinks();
  }
  function syncLinkSwatches(color) {
    if (!linkSwatches) return;
    linkSwatches.querySelectorAll('button[data-color]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.color.toLowerCase() === color.toLowerCase()));
    });
  }
  function openLinkModal(slot) {
    editingLinkSlot = slot;
    const link = quickLinks[slot] || null;
    linkEyebrow.textContent = link ? 'Редактировать ссылку' : 'Быстрая ссылка';
    linkTitle.textContent = link ? 'Изменить ссылку' : 'Добавить ссылку';
    linkSave.textContent = link ? 'Сохранить' : 'Добавить';
    linkDelete.hidden = !link;
    linkName.value = link ? link.name : '';
    linkUrl.value = link ? link.url : '';
    linkColor.value = link ? link.color : DEFAULT_LINK_COLOR;
    linkError.hidden = true;
    syncLinkSwatches(linkColor.value);
    openDialog(linkModal);
    setTimeout(() => linkName.focus(), 60);
  }
  function closeLinkModal() {
    editingLinkSlot = -1;
    closeDialog(linkModal);
  }
  async function saveQuickLink() {
    if (editingLinkSlot < 0) return;
    const url = normalizeLinkUrl(linkUrl.value);
    if (!url) {
      linkError.hidden = false;
      linkUrl.focus();
      return;
    }
    const name = String(linkName.value || '').trim().slice(0, 28) || new URL(url).hostname.replace(/^www\./, '');
    const color = normalizeLinkColor(linkColor.value);
    const existing = quickLinks[editingLinkSlot];
    const changed = existing && (existing.url !== url || existing.name !== name || existing.color !== color);
    if (changed) {
      const ok = await askConfirm(
        'Заменить ссылку?',
        'Кнопка «' + existing.name + '» уже ведёт на ' + existing.url + '. Заменить её?',
        'Заменить'
      );
      if (!ok) return;
    }
    quickLinks[editingLinkSlot] = { name, url, color };
    saveQuickLinks();
    renderQuickLinks();
    closeLinkModal();
    showToast(existing ? 'Ссылка обновлена' : 'Ссылка добавлена');
  }
  async function deleteQuickLink() {
    if (editingLinkSlot < 0) return;
    const link = quickLinks[editingLinkSlot];
    if (!link) return;
    const ok = await askConfirm('Удалить ссылку?', 'Удалить кнопку «' + link.name + '»?', 'Удалить');
    if (!ok) return;
    quickLinks[editingLinkSlot] = null;
    saveQuickLinks();
    renderQuickLinks();
    closeLinkModal();
    showToast('Ссылка удалена');
  }
  async function copyTitle() {
    const title = mTitle.textContent || '';
    if (!title) return;
    try {
      await navigator.clipboard.writeText(title);
      showToast('Название скопировано');
    } catch {
      const area = document.createElement('textarea');
      area.value = title;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      try { document.execCommand('copy'); showToast('Название скопировано'); }
      catch { showToast('Не удалось скопировать название'); }
      area.remove();
    }
  }
  function shareScore(item) {
    if (!item || !item.entry) return 0;
    if (item.entry.status === 'watched') return Number(item.entry.rating) || 0;
    if (item.entry.status === 'good') return goodAvgValue(item.entry);
    return Number(item.film.rating) || 0;
  }
  function formatShareScore(value) {
    return Number(value).toFixed(1).replace('.', ',');
  }
  function getShareItems(categories) {
    const selectedCategories = new Set(categories);
    const out = [];
    for (const [id, entry] of Object.entries(entries)) {
      if (!selectedCategories.has(entry.status)) continue;
      const film = DATA.find((item) => String(item.id) === id);
      if (film) out.push({
        id,
        entry,
        film,
        category: entry.status,
        categoryTitle: SHARE_CATEGORIES[entry.status].title,
      });
    }
    out.sort((a, b) => shareScore(b) - shareScore(a) || a.film.title.localeCompare(b.film.title, 'ru'));
    return out;
  }
  function renderShareCategories() {
    const counts = {
      watched: countStatus('watched'),
      waitlist: countStatus('waitlist'),
      good: countStatus('good'),
    };
    shareCountWatched.textContent = String(counts.watched);
    shareCountWaitlist.textContent = String(counts.waitlist);
    shareCountGood.textContent = String(counts.good);
    shareCategories.querySelectorAll('[data-share-category]').forEach((button) => {
      const category = button.dataset.shareCategory;
      button.disabled = counts[category] === 0;
      button.classList.toggle('is-active', shareChosen.has(category));
      button.setAttribute('aria-pressed', String(shareChosen.has(category)));
    });
  }
  function renderShareList() {
    const selectedCount = shareSelected.size;
    shareSelectionLabel.textContent = 'Выбрано ' + selectedCount + ' из ' + shareItems.length;
    const allSelected = shareItems.length > 0 && selectedCount === shareItems.length;
    shareToggleAll.textContent = allSelected ? 'Снять все' : 'Выбрать все';
    shareToggleAll.disabled = shareItems.length === 0;
    shareGenerate.disabled = selectedCount === 0;
    if (!shareItems.length) {
      shareList.innerHTML = '<div class="share-list-empty">В выбранных разделах пока пусто.</div>';
      return;
    }
    shareList.innerHTML = shareItems.map((item) => {
      const poster = item.film.posterFile
        ? '<img class="share-item-poster" src="' + esc(item.film.posterFile) + '" alt="" loading="lazy">'
        : '<span class="share-item-poster is-empty">нет<br>постера</span>';
      const checked = shareSelected.has(item.id) ? ' checked' : '';
      const metaParts = [];
      if (shareChosen.size > 1) metaParts.push(item.categoryTitle);
      metaParts.push(item.film.year, item.film.country[0]);
      const meta = metaParts.filter(Boolean).join(' · ');
      return '<label class="share-item">' +
        '<input type="checkbox" data-share-id="' + esc(item.id) + '"' + checked + '>' +
        poster +
        '<span class="share-item-main"><span class="share-item-title">' + esc(item.film.title) + '</span><span class="share-item-meta">' + esc(meta) + '</span></span>' +
        '<span class="share-item-score">' + (shareScore(item) ? formatShareScore(shareScore(item)) : '—') + '</span>' +
      '</label>';
    }).join('');
  }
  function toggleShareCategory(category) {
    if (!SHARE_CATEGORIES[category]) return;
    const wasSelected = shareChosen.has(category);
    const previous = new Set(shareSelected);
    if (wasSelected) shareChosen.delete(category);
    else shareChosen.add(category);
    shareItems = getShareItems([...shareChosen]);
    const available = new Set(shareItems.map((item) => item.id));
    if (!wasSelected) {
      for (const item of shareItems) {
        if (item.category === category) previous.add(item.id);
      }
    }
    shareSelected = new Set([...previous].filter((id) => available.has(id)));
    shareStatus.textContent = '';
    renderShareCategories();
    renderShareList();
  }
  function openShareModal() {
    if (countStatus('watched') === 0 && countStatus('waitlist') === 0 && countStatus('good') === 0) {
      showToast('Пока нечем поделиться — добавь что-нибудь в личные списки.');
      return;
    }
    shareChosen = new Set([countStatus('good') ? 'good' : (countStatus('watched') ? 'watched' : 'waitlist')]);
    shareItems = getShareItems([...shareChosen]);
    shareSelected = new Set(shareItems.map((item) => item.id));
    shareStatus.textContent = '';
    renderShareCategories();
    renderShareList();
    openDialog(shareModal);
  }
  function closeShareModal() {
    closeDialog(shareModal);
    shareStatus.textContent = '';
  }
  async function generateSharePdf() {
    if (!window.PolkaPDF) {
      shareStatus.textContent = 'PDF-модуль не загрузился. Перезапусти приложение.';
      return;
    }
    const categories = [...shareChosen];
    const selected = shareItems.filter((item) => shareSelected.has(item.id));
    if (!selected.length || !categories.length) {
      shareStatus.textContent = 'Выбери хотя бы одно произведение.';
      return;
    }
    shareGenerate.disabled = true;
    shareStatus.textContent = 'Собираю PDF…';
    try {
      const bytes = await buildSharePdf(categories, selected);
      const stamp = new Date().toISOString().slice(0, 10);
      const fileKey = categories.length === 1 ? SHARE_CATEGORIES[categories[0]].file : 'selection';
      await sharePdfFile(bytes, 'polka-' + fileKey + '-' + stamp + '.pdf');
      shareStatus.textContent = 'PDF готов.';
      setTimeout(closeShareModal, 500);
    } catch (error) {
      const message = String(error && error.message ? error.message : error);
      if (/cancel/i.test(message)) {
        shareStatus.textContent = 'PDF готов.';
        return;
      }
      console.error('PDF export failed', error);
      shareStatus.textContent = 'Не удалось собрать PDF. Попробуй ещё раз.';
    } finally {
      shareGenerate.disabled = false;
    }
  }
  function bytesToBase64(bytes) {
    let binary = '';
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(binary);
  }
  async function sharePdfFile(bytes, filename) {
    const base64 = bytesToBase64(bytes);
    const filesystem = window.Capacitor?.Plugins?.Filesystem;
    const share = window.Capacitor?.Plugins?.Share;
    if (filesystem && share) {
      const result = await filesystem.writeFile({
        path: filename,
        data: base64,
        directory: 'CACHE',
        recursive: true,
      });
      await share.share({
        title: 'Полка',
        text: 'PDF-подборка из приложения «Полка»',
        url: result.uri,
        dialogTitle: 'Поделиться PDF',
      });
      return;
    }
    const blob = new Blob([bytes], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }
  async function fetchBytes(url) {
    const response = await fetch(url, { cache: 'no-store' });
    if (!response.ok) throw new Error('Не удалось загрузить ' + url);
    return new Uint8Array(await response.arrayBuffer());
  }
  function loadImage(url) {
    return new Promise((resolve, reject) => {
      const image = new Image();
      image.decoding = 'async';
      image.onload = () => resolve(image);
      image.onerror = reject;
      image.src = url;
    });
  }
  function dataUrlBytes(dataUrl) {
    const base64 = String(dataUrl).split(',')[1] || '';
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return bytes;
  }
  async function imageToJpeg(url, maxWidth) {
    const image = await loadImage(url);
    const width = Math.min(maxWidth || 280, image.naturalWidth || maxWidth || 280);
    const height = Math.max(1, Math.round(width * (image.naturalHeight || 1) / (image.naturalWidth || 1)));
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d');
    context.fillStyle = '#0b0c0f';
    context.fillRect(0, 0, width, height);
    context.drawImage(image, 0, 0, width, height);
    return dataUrlBytes(canvas.toDataURL('image/jpeg', 0.82));
  }
  async function makePdfBackground() {
    const canvas = document.createElement('canvas');
    canvas.width = 1240;
    canvas.height = 1754;
    const context = canvas.getContext('2d');
    context.fillStyle = '#0a0b0d';
    context.fillRect(0, 0, canvas.width, canvas.height);
    const posters = DATA.filter((film) => film.posterFile);
    const picks = [];
    for (let i = 0; i < Math.min(22, posters.length); i++) {
      picks.push(posters[(i * 7 + 3) % posters.length]);
    }
    const loaded = [];
    for (let i = 0; i < picks.length; i++) {
      try {
        const image = await loadImage(picks[i].posterFile);
        loaded.push(image);
      } catch {}
    }
    context.save();
    context.filter = 'blur(12px)';
    context.globalAlpha = 0.2;
    loaded.forEach((image, index) => {
      const width = 150 + (index % 3) * 22;
      const height = width * 1.5;
      const x = ((index * 257 + 80) % 1180) - 70;
      const y = ((index * 193 + 40) % 1640) - 80;
      context.drawImage(image, x, y, width, height);
    });
    context.restore();
    const overlay = context.createLinearGradient(0, 0, 0, canvas.height);
    overlay.addColorStop(0, 'rgba(10,11,13,.66)');
    overlay.addColorStop(0.48, 'rgba(10,11,13,.82)');
    overlay.addColorStop(1, 'rgba(10,11,13,.93)');
    context.fillStyle = overlay;
    context.fillRect(0, 0, canvas.width, canvas.height);
    return dataUrlBytes(canvas.toDataURL('image/jpeg', 0.74));
  }
  function pdfLines(text, font, size, maxWidth) {
    const paragraphs = String(text == null ? '' : text).split(/\r?\n/);
    const lines = [];
    for (const paragraph of paragraphs) {
      const words = paragraph.trim().split(/\s+/).filter(Boolean);
      if (!words.length) { lines.push(''); continue; }
      let line = '';
      for (const word of words) {
        const candidate = line ? line + ' ' + word : word;
        if (font.widthOfTextAtSize(candidate, size) <= maxWidth || !line) {
          line = candidate;
        } else {
          lines.push(line);
          line = word;
        }
      }
      if (line) lines.push(line);
    }
    return lines;
  }
  function drawPdfText(page, text, x, y, options) {
    const lines = pdfLines(text, options.font, options.size, options.maxWidth);
    const lineHeight = options.lineHeight || options.size * 1.32;
    let cursor = y;
    for (const line of lines) {
      page.drawText(line, { x, y: cursor, size: options.size, font: options.font, color: options.color });
      cursor -= lineHeight;
    }
    return cursor;
  }
  function addPdfLink(pdf, page, x, y, width, height, url) {
    try {
      const annotation = pdf.context.obj({
        Type: 'Annot',
        Subtype: 'Link',
        Rect: [x, y, x + width, y + height],
        Border: [0, 0, 0],
        A: { Type: 'Action', S: 'URI', URI: window.PolkaPDF.PDFString.of(url) },
      });
      page.node.addAnnot(pdf.context.register(annotation));
    } catch (error) {
      console.warn('PDF link annotation failed', error);
    }
  }
  function addPdfInternalLink(pdf, page, x, y, width, height, targetPage) {
    try {
      const annotation = pdf.context.obj({
        Type: 'Annot',
        Subtype: 'Link',
        Rect: [x, y, x + width, y + height],
        Border: [0, 0, 0],
        Dest: [targetPage.ref, 'XYZ', 0, targetPage.getHeight(), 0],
      });
      page.node.addAnnot(pdf.context.register(annotation));
    } catch (error) {
      console.warn('PDF internal link failed', error);
    }
  }
  async function loadPdfAssets() {
    if (pdfAssetsPromise) return pdfAssetsPromise;
    pdfAssetsPromise = (async () => {
      const [regular, semibold, display, qr, icon, background] = await Promise.all([
        fetchBytes('fonts/pdf-inter-regular.woff'),
        fetchBytes('fonts/pdf-inter-semibold.woff'),
        fetchBytes('fonts/pdf-cormorant-semibold.woff'),
        fetchBytes('assets/qr-code.png'),
        fetchBytes('assets/icon.png'),
        makePdfBackground(),
      ]);
      return { regular, semibold, display, qr, icon, background };
    })();
    return pdfAssetsPromise;
  }
  async function buildSharePdf(categories, items) {
    const { PDFDocument, rgb } = window.PolkaPDF;
    const assets = await loadPdfAssets();
    const documentPdf = await PDFDocument.create();
    documentPdf.registerFontkit(window.PolkaPDF.fontkit);
    const categoryOrder = ['good', 'waitlist', 'watched'];
    const selectedOrder = categoryOrder.filter((category) => categories.includes(category));
    const title = selectedOrder.length === 1 ? SHARE_CATEGORIES[selectedOrder[0]].title : 'Мои списки';
    documentPdf.setTitle('Полка — ' + title);
    documentPdf.setAuthor('Полка');
    documentPdf.setCreator('Полка');
    documentPdf.setSubject('PDF-подборка из личной фильмотеки');
    const regular = await documentPdf.embedFont(assets.regular, { subset: true });
    const semibold = await documentPdf.embedFont(assets.semibold, { subset: true });
    const display = await documentPdf.embedFont(assets.display, { subset: true });
    const background = await documentPdf.embedJpg(assets.background);
    let qr = null;
    let icon = null;
    try { qr = await documentPdf.embedPng(assets.qr); } catch {}
    try { icon = await documentPdf.embedPng(assets.icon); } catch {}
    const pageWidth = 390;
    const pageHeight = 844;
    const cream = rgb(0.949, 0.925, 0.882);
    const amber = rgb(0.847, 0.643, 0.36);
    const muted = rgb(0.604, 0.584, 0.549);
    const dark = rgb(0.039, 0.043, 0.051);
    const siteUrl = 'https://dmitrybylatov.github.io/movies/';
    const siteLabel = 'dmitrybylatov.github.io/movies';
    const siteWidth = regular.widthOfTextAtSize(siteLabel, 7);
    const date = new Date().toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
    const addBackground = (page) => page.drawImage(background, { x: 0, y: 0, width: pageWidth, height: pageHeight });

    const cover = documentPdf.addPage([pageWidth, pageHeight]);
    addBackground(cover);
    cover.drawRectangle({ x: 0, y: 0, width: pageWidth, height: pageHeight, color: dark, opacity: 0.2 });
    if (icon) cover.drawImage(icon, { x: 165, y: 752, width: 60, height: 60 });
    const brandWidth = display.widthOfTextAtSize('ПОЛКА', 30);
    cover.drawText('ПОЛКА', { x: (pageWidth - brandWidth) / 2, y: 726, size: 30, font: display, color: cream });
    cover.drawLine({ start: { x: 24, y: 704 }, end: { x: 366, y: 704 }, thickness: 0.7, color: amber, opacity: 0.7 });
    cover.drawText(title, { x: 24, y: 650, size: 29, font: display, color: cream });
    cover.drawText(items.length + ' ' + plural(items.length, ['произведение', 'произведения', 'произведений']), { x: 26, y: 615, size: 12, font: regular, color: muted });
    cover.drawText('Собрано ' + date, { x: 26, y: 578, size: 9.5, font: regular, color: muted });
    cover.drawText('Версия ' + APP_VERSION, { x: 26, y: 563, size: 8.5, font: regular, color: muted });
    cover.drawText('Сортировка по оценке', { x: 26, y: 548, size: 8.5, font: regular, color: muted });
    if (qr) {
      cover.drawRectangle({ x: 262, y: 52, width: 104, height: 104, color: cream });
      cover.drawImage(qr, { x: 269, y: 59, width: 90, height: 90 });
    }

    const downloadUrl = 'https://dmitrybylatov.github.io/movies/apps/polka/';
    const buttonX = 24;
    const buttonY = 52;
    const buttonWidth = 208;
    const buttonHeight = 104;
    cover.drawRectangle({ x: buttonX, y: buttonY, width: buttonWidth, height: buttonHeight, color: amber });
    const buttonLabel = 'Скачать Полку';
    const buttonLabelWidth = semibold.widthOfTextAtSize(buttonLabel, 17);
    cover.drawText(buttonLabel, { x: buttonX + (buttonWidth - buttonLabelWidth) / 2, y: buttonY + 60, size: 17, font: semibold, color: dark });
    const buttonSub = 'APK для Android';
    const buttonSubWidth = regular.widthOfTextAtSize(buttonSub, 8);
    cover.drawText(buttonSub, { x: buttonX + (buttonWidth - buttonSubWidth) / 2, y: buttonY + 38, size: 8, font: regular, color: dark, opacity: 0.72 });
    addPdfLink(documentPdf, cover, buttonX, buttonY, buttonWidth, buttonHeight, downloadUrl);

    const tocPage = documentPdf.addPage([pageWidth, pageHeight]);
    addBackground(tocPage);
    const tocEntries = [];

    const newSectionPage = (category, continuation) => {
      const page = documentPdf.addPage([pageWidth, pageHeight]);
      addBackground(page);
      page.drawText('ПОЛКА', { x: 24, y: 816, size: 6.5, font: semibold, color: amber });
      page.drawText(SHARE_CATEGORIES[category].title.toUpperCase(), { x: 24, y: continuation ? 789 : 787, size: continuation ? 12 : 23, font: display, color: cream });
      const sectionDateWidth = regular.widthOfTextAtSize(date, 6.5);
      page.drawText(date, { x: 366 - sectionDateWidth, y: 816, size: 6.5, font: regular, color: muted });
      if (continuation) {
        page.drawText('продолжение', { x: 24, y: 773, size: 7, font: regular, color: muted });
      }
      page.drawLine({ start: { x: 24, y: 756 }, end: { x: 366, y: 756 }, thickness: 0.5, color: amber, opacity: 0.45 });
      return page;
    };

    for (const category of selectedOrder) {
      const categoryItems = items.filter((item) => item.category === category);
      let page = newSectionPage(category, false);
      tocEntries.push({ category, count: categoryItems.length, page, pageNumber: documentPdf.getPages().length });
      let cursorY = 738;
      let rowOnPage = 0;
      for (const item of categoryItems) {
        const film = item.film;
        const note = item.entry.note || '';
        const criteria = item.entry.status === 'good'
          ? GOOD_CRITERIA.map(([key, label]) => label + ' ' + (item.entry.scores[key] || 0)).join(' · ')
          : '';
        const meta = [film.year, film.country.slice(0, 2).join(', ')].filter(Boolean).join(' · ');
        const titleLines = pdfLines(film.title, semibold, 15.5, 216);
        const metaLines = pdfLines(meta, regular, 8, 216);
        const criteriaLines = criteria ? pdfLines(criteria, regular, 7.5, 216) : [];
        const noteLines = note ? pdfLines(note, regular, 9, 216) : [];
        const textHeight = titleLines.length * 18 + metaLines.length * 10 + 25 + criteriaLines.length * 10 + (note ? 12 + noteLines.length * 12 : 0);
        const blockHeight = Math.max(168, textHeight + 18);
        if (cursorY - blockHeight < 28) {
          page = newSectionPage(category, true);
          cursorY = 738;
          rowOnPage = 0;
        }
        const top = cursorY;
        const posterLeft = rowOnPage % 2 === 0;
        const posterX = posterLeft ? 24 : 254;
        const textX = posterLeft ? 150 : 24;
        let posterBytes = null;
        if (film.posterFile) {
          try { posterBytes = await imageToJpeg(film.posterFile, 260); } catch {}
        }
        if (posterBytes) {
          try {
            const poster = await documentPdf.embedJpg(posterBytes);
            page.drawImage(poster, { x: posterX, y: top - 168, width: 112, height: 168 });
          } catch {}
        } else {
          page.drawRectangle({ x: posterX, y: top - 168, width: 112, height: 168, color: dark, borderColor: amber, borderWidth: 0.4 });
          drawPdfText(page, film.title, posterX + 6, top - 80, { size: 8.5, font: regular, color: muted, maxWidth: 100, lineHeight: 10 });
        }
        let textY = top - 14;
        textY = drawPdfText(page, film.title, textX, textY, { size: 15.5, font: semibold, color: cream, maxWidth: 216, lineHeight: 18 }) - 4;
        textY = drawPdfText(page, meta, textX, textY, { size: 8, font: regular, color: muted, maxWidth: 216, lineHeight: 10 }) - 3;
        const score = shareScore(item);
        page.drawText(score ? formatShareScore(score) + ' / 10' : '—', { x: textX, y: textY - 5, size: 20, font: display, color: amber });
        textY -= 24;
        if (criteria) {
          textY = drawPdfText(page, criteria, textX, textY, { size: 7.5, font: regular, color: muted, maxWidth: 216, lineHeight: 10 });
        }
        if (note) {
          page.drawText('ЗАМЕТКА', { x: textX, y: textY - 2, size: 6, font: semibold, color: amber });
          drawPdfText(page, note, textX, textY - 14, { size: 9, font: regular, color: cream, maxWidth: 216, lineHeight: 12 });
        }
        if (rowOnPage > 0) {
          page.drawLine({ start: { x: 24, y: top + 10 }, end: { x: 366, y: top + 10 }, thickness: 0.35, color: amber, opacity: 0.28 });
        }
        cursorY = top - blockHeight - 10;
        rowOnPage++;
      }
    }

    tocPage.drawText('ПОЛКА', { x: 24, y: 812, size: 7, font: semibold, color: amber });
    tocPage.drawText('Содержание', { x: 24, y: 760, size: 26, font: display, color: cream });
    tocPage.drawLine({ start: { x: 24, y: 742 }, end: { x: 366, y: 742 }, thickness: 0.5, color: amber, opacity: 0.55 });
    tocPage.drawText(siteLabel, { x: 24, y: 38, size: 7, font: regular, color: muted });
    addPdfLink(documentPdf, tocPage, 22, 35, siteWidth + 4, 12, siteUrl);
    let tocY = 690;
    for (const entry of tocEntries) {
      const categoryTitle = SHARE_CATEGORIES[entry.category].title;
      tocPage.drawText(categoryTitle, { x: 24, y: tocY, size: 16, font: semibold, color: cream });
      tocPage.drawText(entry.count + ' ' + plural(entry.count, ['произведение', 'произведения', 'произведений']), { x: 24, y: tocY - 16, size: 8, font: regular, color: muted });
      const pageText = String(entry.pageNumber);
      const pageTextWidth = regular.widthOfTextAtSize(pageText, 10);
      tocPage.drawText(pageText, { x: 366 - pageTextWidth, y: tocY, size: 10, font: regular, color: amber });
      addPdfInternalLink(documentPdf, tocPage, 24, tocY - 8, 342, 30, entry.page);
      tocY -= 52;
    }
    const pages = documentPdf.getPages();
    for (let i = 1; i < pages.length; i++) {
      pages[i].drawText(String(i + 1), { x: pageWidth - 24 - 5, y: 24, size: 7, font: regular, color: muted });
    }
    return documentPdf.save();
  }
  function versionParts(version) {
    return String(version || '').replace(/^v/i, '').split('.').map((part) => Number(part.replace(/\D/g, '')) || 0);
  }
  function compareVersions(a, b) {
    const left = versionParts(a);
    const right = versionParts(b);
    const length = Math.max(left.length, right.length);
    for (let i = 0; i < length; i++) {
      if ((left[i] || 0) > (right[i] || 0)) return 1;
      if ((left[i] || 0) < (right[i] || 0)) return -1;
    }
    return 0;
  }
  async function checkForUpdates() {
    updateCheck.disabled = true;
    try {
      const response = await fetch(UPDATE_MANIFEST + '?t=' + Date.now(), { cache: 'no-store' });
      if (!response.ok) throw new Error('manifest ' + response.status);
      const data = await response.json();
      const latest = String(data.version || '');
      updateNotes.innerHTML = '';
      if (compareVersions(latest, APP_VERSION) > 0) {
        updateTitle.textContent = 'Доступна версия ' + latest;
        updateText.textContent = 'Сейчас установлена версия ' + APP_VERSION + '. Новая версия уже готова.';
        const notes = Array.isArray(data.notes) ? data.notes : [];
        updateNotes.innerHTML = notes.map((note) => '<li>' + esc(note) + '</li>').join('');
        updateNotes.hidden = notes.length === 0;
        updateDownload.hidden = !data.url;
        updateDownload.href = data.url || '#';
      } else {
        updateTitle.textContent = 'Установлена последняя версия';
        updateText.textContent = 'Полка ' + APP_VERSION + ' — актуальная версия.';
        updateNotes.hidden = true;
        updateDownload.hidden = true;
      }
      openDialog(updateModal);
    } catch (error) {
      console.warn('Update check failed', error);
      showToast('Не удалось проверить обновление. Проверь подключение.');
    } finally {
      updateCheck.disabled = false;
    }
  }
  function normalizeEntry(id, raw) {
    if (!raw) return null;
    const status = raw.status;
    if (STATUSES.indexOf(status) === -1) return null;
    const entry = { status, updatedAt: String(raw.updatedAt || '') };
    if (status === 'watched') {
      const rating = Number(raw.rating);
      if (!Number.isFinite(rating) || rating < 1 || rating > 10) return null;
      entry.rating = rating;
      entry.note = String(raw.note || '');
    }
    if (status === 'waitlist') entry.note = String(raw.note || '');
    if (status === 'good') {
      const scores = raw.scores || {};
      const clean = {};
      for (const [key] of GOOD_CRITERIA) {
        const value = Number(scores[key]);
        if (!Number.isFinite(value) || value < 1 || value > 10) return null;
        clean[key] = value;
      }
      entry.scores = clean;
      entry.note = String(raw.note || '');
    }
    return entry;
  }
  function loadState() {
    const obj = safeParse(readStore('local', LS_STATE), {});
    const out = {}, gone = {};
    if (obj.entries && typeof obj.entries === 'object') {
      for (const [id, raw] of Object.entries(obj.entries)) {
        const e = normalizeEntry(id, raw);
        if (e) out[id] = e;
      }
    } else {
      if (obj.items && typeof obj.items === 'object') {
        for (const [id, raw] of Object.entries(obj.items)) {
          const e = normalizeEntry(id, { ...raw, status: 'watched' });
          if (e) out[id] = e;
        }
      }
      if (obj.waitlist && typeof obj.waitlist === 'object') {
        for (const [id, raw] of Object.entries(obj.waitlist)) {
          const e = normalizeEntry(id, { ...raw, status: 'waitlist' });
          if (e) out[id] = e;
        }
      }
      if (obj.good && typeof obj.good === 'object') {
        for (const [id, raw] of Object.entries(obj.good)) {
          const e = normalizeEntry(id, { ...raw, status: 'good' });
          if (e) out[id] = e;
        }
      }
      if (obj.trash && typeof obj.trash === 'object') {
        for (const [id, raw] of Object.entries(obj.trash)) {
          const e = normalizeEntry(id, { ...raw, status: 'trash' });
          if (e) out[id] = e;
        }
      }
      if (!obj.items && !obj.waitlist && !obj.good && !obj.trash && !obj.entries && !obj.deleted) {
        for (const [id, raw] of Object.entries(obj)) {
          const e = normalizeEntry(id, { ...raw, status: 'watched' });
          if (e) out[id] = e;
        }
      }
    }
    if (obj.deleted && typeof obj.deleted === 'object') {
      for (const [id, ts] of Object.entries(obj.deleted)) gone[id] = String(ts);
    }
    for (const [id, ts] of Object.entries(gone)) {
      if (out[id] && (out[id].updatedAt || '') <= ts) delete out[id];
    }
    return { entries: out, deleted: gone };
  }
  let widgetTimer = 0;
  function pushWidgetData() {
    const plugin = window.Capacitor?.Plugins?.WidgetData;
    if (!plugin || typeof plugin.update !== 'function') return;
    clearTimeout(widgetTimer);
    widgetTimer = setTimeout(() => {
      const free = DATA.filter((f) => !entries[f.id]);
      const counts = { films: 0, series: 0, cartoons: 0, anime: 0, total: free.length };
      for (const film of free) {
        const type = category(film);
        if (type === 'film') counts.films++;
        else if (type === 'series') counts.series++;
        else if (type === 'cartoon') counts.cartoons++;
        else counts.anime++;
      }
      counts.watched = countStatus('watched');
      counts.waitlist = countStatus('waitlist');
      counts.good = countStatus('good');
      counts.trash = countStatus('trash');
      const films = free.map((film) => ({
        id: String(film.id),
        title: film.title,
        year: String(film.year || ''),
        type: category(film),
      }));
      plugin.update({ counts, films: JSON.stringify(films) }).catch(() => {});
    }, 250);
  }

  function saveLocal() {
    writeStore('local', LS_STATE, JSON.stringify({ entries, deleted }));
    pushWidgetData();
  }
  function showToast(text) {
    toast.textContent = text;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3400);
  }

  function statusMarkup(f) {
    const e = entries[f.id];
    if (!e) return '';
    if (e.status === 'watched') return '<span class="my-rate"><i>МОЯ</i>' + e.rating + '</span>';
    if (e.status === 'good') return '<span class="state-badge is-good">Годнота ' + goodAvgLabel(e) + '</span>';
    if (e.status === 'waitlist') return '<span class="state-badge">В листе</span>';
    return '<span class="state-badge is-trash">В корзине</span>';
  }

  function posterMarkup(f, cls) {
    if (f.posterFile) {
      return '<div class="' + (cls || 'poster') + '">' +
        '<img src="' + esc(f.posterFile) + '" alt="Постер «' + esc(f.title) + '»" loading="lazy" decoding="async" onerror="this.closest(\'.poster\').classList.add(\'broken\');this.remove()">' +
        '<span class="kind">' + kindLabel(f) + '</span>' +
        statusMarkup(f) +
        ratingMarkup(f) +
      '</div>';
    }
    return '<div class="' + (cls || 'poster') + ' fallback">' +
      '<span class="ph"><small>без постера</small><strong>' + esc(f.title) + '</strong></span>' +
      '<span class="kind">' + kindLabel(f) + '</span>' +
      statusMarkup(f) +
      ratingMarkup(f) +
    '</div>';
  }

  function ratingMarkup(f) {
    const r = fmtRating(f.rating);
    return r
      ? '<span class="rate"><i>КП</i>' + r + '</span>'
      : '<span class="rate none">КП —</span>';
  }

  function cardMarkup(f) {
    const year = esc(f.year);
    const country = esc(f.country[0] || '');
    const genres = esc(f.genres.slice(0, 3).join(' · '));
    return '<article class="card" data-id="' + esc(f.id) + '" tabindex="0" role="button" aria-label="Открыть карточку «' + esc(f.title) + '»">' +
      posterMarkup(f) +
      '<div class="card-body">' +
        '<div class="card-meta"><span>' + year + '</span><span class="sep">·</span><span>' + country + '</span></div>' +
        '<h3>' + esc(f.title) + '</h3>' +
        '<p class="genres">' + genres + '</p>' +
      '</div>' +
    '</article>';
  }

  function pagerMarkup(pageCount) {
    let html = '<button class="pager-step" type="button" data-page="prev" aria-label="Предыдущая страница"' + (state.page === 1 ? ' disabled' : '') + '>‹</button>';
    for (let page = 1; page <= pageCount; page++) {
      const active = page === state.page;
      html += '<button type="button" data-page="' + page + '"' +
        (active ? ' class="is-active" aria-current="page"' : '') +
        ' aria-label="Страница ' + page + '">' + page + '</button>';
    }
    html += '<button class="pager-step" type="button" data-page="next" aria-label="Следующая страница"' + (state.page === pageCount ? ' disabled' : '') + '>›</button>';
    return html;
  }

  function renderPagers(pageCount) {
    const markup = pageCount > 1 ? pagerMarkup(pageCount) : '';
    [pagerTop, pagerBottom].forEach((el) => {
      if (!el) return;
      el.hidden = pageCount <= 1;
      el.innerHTML = markup;
    });
  }

  function goToPage(page) {
    const pageCount = Math.max(1, Math.ceil(current.length / PAGE_SIZE));
    const next = Math.min(Math.max(1, page), pageCount);
    if (next === state.page) return;
    state.page = next;
    apply();
    const section = document.getElementById('collection');
    if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function updateSortLabels() {
    const ratingOpt = sortSelect.querySelector('option[value="rating"]');
    const addedOpt = sortSelect.querySelector('option[value="added"]');
    if (!ratingOpt || !addedOpt) return;
    if (state.filter === 'watched' || state.filter === 'good') {
      ratingOpt.textContent = 'По моей оценке';
      addedOpt.textContent = state.filter === 'watched' ? 'Сначала оценённые' : 'Сначала добавленные';
    } else if (state.filter === 'waitlist' || state.filter === 'trash') {
      ratingOpt.textContent = 'По оценке КП';
      addedOpt.textContent = 'Сначала добавленные';
    } else {
      ratingOpt.textContent = 'По оценке';
      addedOpt.textContent = 'Как в подборке';
    }
  }

  function updateStats() {
    const free = DATA.filter((f) => !entries[f.id]);
    const counts = { film: 0, series: 0, cartoon: 0, anime: 0 };
    for (const film of free) counts[category(film)]++;
    if (statFilms) statFilms.textContent = String(counts.film);
    if (statSeries) statSeries.textContent = String(counts.series);
    if (statCartoons) statCartoons.textContent = String(counts.cartoon);
    if (statAnime) statAnime.textContent = String(counts.anime);
    const label = free.length + ' ' + plural(free.length, ['название', 'названия', 'названий']);
    if (topCount) topCount.textContent = label;
    if (footerCount) footerCount.textContent = label;
    return free.length;
  }

  function apply() {
    const q = state.q.trim().toLowerCase();
    const personal = isPersonal(state.filter);
    const remaining = updateStats();
    current = DATA.filter((f) => {
      const e = entries[f.id];
      if (personal) {
        if (!e || e.status !== state.filter) return false;
      } else {
        if (e) return false;
        if (state.filter !== 'all' && category(f) !== state.filter) return false;
      }
      if (q && haystack(f).indexOf(q) === -1) return false;
      return true;
    });

    if (state.sort === 'year') {
      current.sort((a, b) => Number(b.year) - Number(a.year) || (b.rating || 0) - (a.rating || 0));
    } else if (state.sort === 'rating') {
      current.sort((a, b) => {
        const av = state.filter === 'watched'
          ? (entries[a.id]?.rating || 0)
          : state.filter === 'good'
            ? goodAvgValue(entries[a.id])
            : (a.rating == null ? -1 : a.rating);
        const bv = state.filter === 'watched'
          ? (entries[b.id]?.rating || 0)
          : state.filter === 'good'
            ? goodAvgValue(entries[b.id])
            : (b.rating == null ? -1 : b.rating);
        return bv - av || Number(b.year) - Number(a.year);
      });
    } else if (state.sort === 'title') {
      current.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
    } else if (state.sort === 'added' && personal) {
      current.sort((a, b) => (entries[b.id]?.updatedAt || '').localeCompare(entries[a.id]?.updatedAt || ''));
    }

    const queryKey = state.filter + '\u0000' + q + '\u0000' + state.sort;
    if (queryKey !== lastQueryKey) {
      state.page = 1;
      lastQueryKey = queryKey;
    }
    const pageCount = Math.max(1, Math.ceil(current.length / PAGE_SIZE));
    state.page = Math.min(Math.max(1, state.page), pageCount);
    const pageStart = (state.page - 1) * PAGE_SIZE;

    grid.innerHTML = current.slice(pageStart, pageStart + PAGE_SIZE).map(cardMarkup).join('');
    empty.hidden = current.length !== 0;
    grid.hidden = current.length === 0;
    renderPagers(current.length ? pageCount : 0);

    if (!current.length) {
      let text = 'Ничего не нашлось.';
      if (state.filter === 'watched' && countStatus('watched') === 0) text = 'Пока ничего не просмотрено.';
      else if (state.filter === 'waitlist' && countStatus('waitlist') === 0) text = 'Лист ожидания пока пуст.';
      else if (state.filter === 'good' && countStatus('good') === 0) text = 'В реальной годноте пока пусто.';
      else if (state.filter === 'trash' && countStatus('trash') === 0) text = 'Корзина пуста.';
      empty.querySelector('p').textContent = text;
      resetBtn.textContent = personal ? 'Показать всю коллекцию' : 'Сбросить фильтры';
    }

    let label;
    if (state.filter === 'watched') label = 'Просмотрено ' + current.length;
    else if (state.filter === 'waitlist') label = 'В листе ожидания ' + current.length;
    else if (state.filter === 'good') label = 'Годнота ' + current.length;
    else if (state.filter === 'trash') label = 'В корзине ' + current.length;
    else if (q || state.filter !== 'all') label = 'Показано ' + current.length + ' из ' + remaining;
    else label = remaining + ' ' + plural(remaining, ['название', 'названия', 'названий']);
    if (personal && q) label += ' из ' + countStatus(state.filter);
    countLabel.textContent = label;

    watchedCountEl.textContent = String(countStatus('watched'));
    waitlistCountEl.textContent = String(countStatus('waitlist'));
    goodCountEl.textContent = String(countStatus('good'));
    trashCountEl.textContent = String(countStatus('trash'));
    updateSortLabels();
  }

  function openDialog(el) {
    lastFocus = document.activeElement;
    el.hidden = false;
    document.body.classList.add('locked');
    const btn = el.querySelector('.close');
    if (btn) btn.focus();
  }

  function closeDialog(el) {
    if (el.hidden) return;
    el.hidden = true;
    if (!document.querySelector('.modal:not([hidden])')) {
      document.body.classList.remove('locked');
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
  }

  function handleDeepLink(raw) {
    if (!raw) return;
    try {
      const match = String(raw).match(/^polka:\/\/([^/]+)\/?(.*)$/i);
      if (!match) return;
      const kind = match[1].toLowerCase();
      const value = decodeURIComponent(match[2].replace(/^\/+/, ''));
      if (kind === 'film') {
        const film = DATA.find((x) => String(x.id) === value);
        if (film) {
          fillModal(film, false);
          openDialog(modal);
        }
        return;
      }
      if (kind === 'list') {
        const filter = value || 'all';
        if (filter === 'all' || isPersonal(filter)) {
          state.filter = filter;
          document.querySelectorAll('.filter').forEach((btn) => {
            btn.setAttribute('aria-pressed', String(btn.dataset.filter === filter));
          });
          apply();
          const collection = document.getElementById('collection');
          if (collection) collection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    } catch {}
  }

  function askConfirm(title, text, okLabel) {
    if (confirmResolve) resolveConfirm(false);
    confirmTitle.textContent = title;
    confirmText.textContent = text;
    confirmOk.textContent = okLabel || 'Подтвердить';
    return new Promise((resolve) => {
      confirmResolve = resolve;
      openDialog(confirmModal);
      setTimeout(() => confirmOk.focus(), 60);
    });
  }

  function resolveConfirm(ok) {
    const resolve = confirmResolve;
    confirmResolve = null;
    closeDialog(confirmModal);
    if (resolve) resolve(ok);
  }

  async function confirmMove(id, target) {
    const entry = entries[id];
    if (!entry || entry.status === target) return true;
    const film = DATA.find((x) => x.id === id);
    const title = film ? '«' + film.title + '»' : 'Это произведение';
    return askConfirm(
      'Переместить произведение?',
      title + ' сейчас в разделе ' + STATUS_TITLES[entry.status] + '. Переместить в ' + STATUS_TARGETS[target] + '?',
      'Переместить'
    );
  }

  async function confirmRemove(id) {
    const entry = entries[id];
    if (!entry || entry.status === 'trash') return true;
    const film = DATA.find((x) => x.id === id);
    const title = film ? '«' + film.title + '»' : 'Это произведение';
    return askConfirm(
      'Убрать из раздела?',
      'Убрать ' + title + ' ' + STATUS_REMOVE_LABELS[entry.status] + '? Произведение вернётся в общую коллекцию.',
      'Убрать'
    );
  }

  function detailActions(f) {
    const status = statusOf(f.id);
    mWatch.textContent = status === 'watched' ? 'Изменить оценку' : 'Просмотрено';
    mWaitBtn.textContent = status === 'waitlist' ? 'Изменить заметку' : 'В лист ожидания';
    mGoodBtn.textContent = status === 'good' ? 'Изменить оценку' : 'В годноту';
    mTrashBtn.textContent = status === 'trash' ? 'Вернуть в коллекцию' : 'В корзину';
    mRemoveBtn.hidden = !status || status === 'trash';
    if (!mRemoveBtn.hidden) mRemoveBtn.textContent = 'Убрать ' + STATUS_REMOVE_LABELS[status];
    if (status === 'watched') {
      mWatchedView.hidden = false;
      mWatchedViewText.textContent = entries[f.id].note || 'Без комментария.';
    } else {
      mWatchedView.hidden = true;
      mWatchedViewText.textContent = '';
    }
    if (status === 'waitlist') {
      mWaitView.hidden = false;
      mWaitViewText.textContent = entries[f.id].note || 'Без заметки.';
    } else {
      mWaitView.hidden = true;
      mWaitViewText.textContent = '';
    }
    if (status === 'good') {
      mGoodView.hidden = false;
      mGoodViewText.textContent = entries[f.id].note || 'Без заметки.';
    } else {
      mGoodView.hidden = true;
      mGoodViewText.textContent = '';
    }
  }

  function openRating(id) {
    const f = DATA.find((x) => x.id === id);
    if (!f) return;
    ratingTarget = f;
    const e = entries[f.id];
    selectedRating = e && e.status === 'watched' ? e.rating : 0;
    wTitle.textContent = f.title;
    wOrig.textContent = f.original && f.original.toLowerCase() !== f.title.toLowerCase() ? f.original : '';
    wOrig.hidden = !wOrig.textContent;
    wKp.textContent = f.rating != null ? 'Кинопоиск: ' + fmtRating(f.rating) : 'На Кинопоиске пока без оценки';
    wNote.value = e ? (e.note || '') : '';
    wScale.innerHTML = Array.from({ length: 10 }, (_, i) => {
      const v = i + 1;
      const on = selectedRating === v;
      return '<button type="button" data-v="' + v + '" class="' + (on ? 'is-on' : '') + '" aria-label="Оценка ' + v + '" aria-pressed="' + on + '">' + v + '</button>';
    }).join('');
    wSave.disabled = !selectedRating;
    wRemove.hidden = !(e && e.status === 'watched');
    wHint.textContent = e && e.status === 'watched'
      ? 'Твоя оценка: ' + e.rating + '. Можно изменить.'
      : 'Поставь оценку от 1 до 10 — она сохранится только у тебя.';
    openDialog(watchModal);
    setTimeout(() => {
      const el = wScale.querySelector('.is-on') || wScale.querySelector('button');
      if (el) el.focus();
    }, 60);
  }

  function openWaitlist(id) {
    const f = DATA.find((x) => x.id === id);
    if (!f) return;
    detailId = f.id;
    const e = entries[f.id];
    waitTitle.textContent = f.title;
    waitOrig.textContent = f.original && f.original.toLowerCase() !== f.title.toLowerCase() ? f.original : '';
    waitOrig.hidden = !waitOrig.textContent;
    waitNote.value = e && e.status === 'waitlist' ? (e.note || '') : '';
    waitRemove.hidden = !(e && e.status === 'waitlist');
    waitHint.textContent = e && e.status === 'waitlist'
      ? 'Заметка уже сохранена. Можно изменить.'
      : 'Например: смотрю на Netflix, остановился на 2 сезоне 4 серии.';
    openDialog(waitModal);
    setTimeout(() => waitNote.focus(), 60);
  }

  function updateGoodAvg() {
    const values = GOOD_CRITERIA.map(([key]) => Number(goodValues[key]) || 0);
    const complete = values.every((v) => v >= 1);
    goodSave.disabled = !complete;
    goodAvg.textContent = complete
      ? 'Средняя оценка: ' + (values.reduce((s, v) => s + v, 0) / GOOD_CRITERIA.length).toFixed(1).replace('.', ',')
      : 'Поставь все четыре оценки';
  }

  function openGood(id) {
    const f = DATA.find((x) => x.id === id);
    if (!f) return;
    goodTarget = f;
    const e = entries[f.id];
    goodValues = {};
    goodTitle.textContent = f.title;
    goodOrig.textContent = f.original && f.original.toLowerCase() !== f.title.toLowerCase() ? f.original : '';
    goodOrig.hidden = !goodOrig.textContent;
    goodScores.innerHTML = GOOD_CRITERIA.map(([key, label]) => {
      const value = e && e.status === 'good' ? (e.scores[key] || 0) : 0;
      if (value) goodValues[key] = value;
      return '<div class="score-row"><span class="score-label">' + esc(label) + '</span><div class="score-scale" data-key="' + key + '">' +
        Array.from({ length: 10 }, (_, i) => {
          const v = i + 1;
          const on = value === v;
          return '<button type="button" data-key="' + key + '" data-v="' + v + '" class="' + (on ? 'is-on' : '') + '" aria-label="' + esc(label) + ': ' + v + '" aria-pressed="' + on + '">' + v + '</button>';
        }).join('') +
      '</div></div>';
    }).join('');
    goodNote.value = e && e.status === 'good' ? (e.note || '') : '';
    goodRemove.hidden = !(e && e.status === 'good');
    goodHint.textContent = 'Оценка складывается из четырёх критериев, в карточку идёт средняя.';
    updateGoodAvg();
    openDialog(goodModal);
    setTimeout(() => {
      const el = goodScores.querySelector('.is-on') || goodScores.querySelector('button');
      if (el) el.focus();
    }, 60);
  }

  function fillModal(f, isRandom) {
    detailId = f.id;
    mEyebrow.textContent = isRandom ? 'Случайный выбор' : 'Из коллекции';
    mTitle.textContent = f.title;
    mOrig.textContent = f.original && f.original.toLowerCase() !== f.title.toLowerCase() ? f.original : '';
    mOrig.hidden = !mOrig.textContent;
    mNote.textContent = f.note || '';
    mNote.hidden = !f.note;
    mDesc.textContent = f.desc || 'Описание пока не добавлено.';
    mWatch.dataset.id = f.id;
    mWaitBtn.dataset.id = f.id;
    mGoodBtn.dataset.id = f.id;
    mTrashBtn.dataset.id = f.id;
    rerollBtn.hidden = !isRandom;
    detailActions(f);

    mPoster.innerHTML = posterMarkup(f);

    const r = fmtRating(f.rating);
    const meta = [];
    meta.push('<span>' + esc(f.year) + '</span>');
    if (f.country.length) meta.push('<span class="sep">·</span><span>' + esc(f.country.slice(0, 2).join(', ')) + '</span>');
    if (f.duration) meta.push('<span class="sep">·</span><span>' + duration(f.duration) + '</span>');
    if (f.genres.length) meta.push('<span class="sep">·</span><span>' + esc(f.genres.slice(0, 3).join(', ')) + '</span>');
    if (r) {
      const votes = f.votes ? new Intl.NumberFormat('ru-RU').format(f.votes) : '';
      meta.push('<span class="sep">·</span><span class="m-rate">' + r + '</span><span class="sep">·</span><span>' + votes + ' ' + plural(f.votes, ['оценка', 'оценки', 'оценок']) + ' на КП</span>');
    } else {
      meta.push('<span class="sep">·</span><span>без оценки на Кинопоиске</span>');
    }
    const e = entries[f.id];
    if (e) {
      const label = e.status === 'watched'
        ? 'Моя ' + e.rating
        : e.status === 'waitlist'
          ? 'В листе ожидания'
          : e.status === 'good'
            ? 'Реальная годнота · ' + goodAvgLabel(e)
            : 'В корзине';
      meta.push('<span class="sep">·</span><span class="m-rate">' + esc(label) + '</span>');
    }
    mMeta.innerHTML = meta.join('');

    const rows = [];
    if (f.director.length) rows.push(['Режиссёр', f.director.join(', ')]);
    if (f.cast.length) rows.push(['В ролях', f.cast.slice(0, 4).join(', ')]);
    if (f.country.length) rows.push(['Страна', f.country.join(', ')]);
    rows.push(['Тип', kindLabel(f)]);
    mCredits.innerHTML = rows.map(([k, v]) => '<div><dt>' + esc(k) + '</dt><dd>' + esc(v) + '</dd></div>').join('');
    mLink.href = f.url;
  }

  async function pickRandom() {
    if (rolling) return;
    let pool = current.filter((f) => !entries[f.id]);
    if (!pool.length) pool = DATA.filter((f) => !entries[f.id]);
    if (!pool.length) {
      showToast('Все произведения уже разобраны по личным спискам.');
      return;
    }
    let f = pool[Math.floor(Math.random() * pool.length)];
    if (pool.length > 1) {
      let guard = 0;
      while (f.id === lastPick && guard++ < 12) f = pool[Math.floor(Math.random() * pool.length)];
    }
    lastPick = f.id;
    rolling = true;
    let reduceMotion = false;
    try {
      reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch {}
    if (!reduceMotion && rollOverlay) {
      rollOverlay.hidden = false;
      requestAnimationFrame(() => rollOverlay.classList.add('is-on'));
      await new Promise((resolve) => setTimeout(resolve, 980));
      rollOverlay.classList.remove('is-on');
      await new Promise((resolve) => setTimeout(resolve, 160));
      rollOverlay.hidden = true;
    }
    fillModal(f, true);
    openDialog(modal);
    rolling = false;
  }

  async function moveToTrash() {
    if (!detailId) return;
    const id = detailId;
    const status = statusOf(id);
    if (status === 'trash') {
      const ok = await askConfirm('Вернуть в коллекцию?', 'Произведение снова появится в общей коллекции.', 'Вернуть');
      if (!ok) return;
      delete entries[id];
      deleted[id] = new Date().toISOString();
      showToast('Возвращено в коллекцию');
    } else {
      const ok = await confirmMove(id, 'trash');
      if (!ok) return;
      entries[id] = { status: 'trash', updatedAt: new Date().toISOString() };
      delete deleted[id];
      showToast('Убрано в корзину');
    }
    saveLocal();
    closeDialog(modal);
    detailId = null;
    apply();

  }

  function initRain() {
    if (!rain) return;
    try {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    } catch {}
    const posterPool = DATA.filter((f) => f.posterFile);
    const ratingPool = DATA.filter((f) => f.rating != null);
    if (!posterPool.length && !ratingPool.length) return;
    const count = window.innerWidth < 700 ? 14 : 26;
    for (let i = 0; i < count; i++) {
      const isRating = ratingPool.length > 0 && (posterPool.length === 0 || Math.random() < 0.45);
      const pool = isRating ? ratingPool : posterPool;
      if (!pool.length) continue;
      const f = pool[Math.floor(Math.random() * pool.length)];
      const el = document.createElement('div');
      el.className = 'rain-item' + (isRating ? ' is-rating' : '');
      el.style.left = (4 + Math.random() * 92) + '%';
      el.style.animationDuration = (12 + Math.random() * 14).toFixed(2) + 's';
      el.style.animationDelay = (-Math.random() * 20).toFixed(2) + 's';
      el.style.setProperty('--rot', (Math.random() * 10 - 5).toFixed(1) + 'deg');
      el.innerHTML = isRating
        ? '<span class="rain-number">' + fmtRating(f.rating) + '</span>'
        : '<img src="' + esc(f.posterFile) + '" alt="" loading="lazy" decoding="async">';
      rain.appendChild(el);
    }
  }

  document.querySelectorAll('.filter').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.filter = btn.dataset.filter;
      document.querySelectorAll('.filter').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      apply();
    });
  });

  if (quickLinksEl) {
    quickLinksEl.querySelectorAll('[data-link-slot]').forEach((button) => {
      bindLinkButton(button, Number(button.dataset.linkSlot));
    });
    renderQuickLinks();
  }
  mCopy.addEventListener('click', copyTitle);
  linkSave.addEventListener('click', saveQuickLink);
  linkDelete.addEventListener('click', deleteQuickLink);
  linkCancel.addEventListener('click', closeLinkModal);
  linkColor.addEventListener('input', () => syncLinkSwatches(linkColor.value));
  linkSwatches.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-color]');
    if (!button) return;
    linkColor.value = button.dataset.color;
    syncLinkSwatches(linkColor.value);
  });
  linkUrl.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') { event.preventDefault(); saveQuickLink(); }
  });
  linkName.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') { event.preventDefault(); linkUrl.focus(); }
  });

  appVersionEl.textContent = 'v' + APP_VERSION;
  sharePdfBtn.addEventListener('click', openShareModal);
  shareCategories.addEventListener('click', (event) => {
    const button = event.target.closest('[data-share-category]');
    if (button && !button.disabled) toggleShareCategory(button.dataset.shareCategory);
  });
  shareList.addEventListener('change', (event) => {
    const input = event.target.closest('input[data-share-id]');
    if (!input) return;
    if (input.checked) shareSelected.add(input.dataset.shareId);
    else shareSelected.delete(input.dataset.shareId);
    renderShareList();
  });
  shareToggleAll.addEventListener('click', () => {
    if (shareSelected.size === shareItems.length) shareSelected.clear();
    else shareSelected = new Set(shareItems.map((item) => item.id));
    renderShareList();
  });
  shareGenerate.addEventListener('click', generateSharePdf);
  shareCancel.addEventListener('click', closeShareModal);
  updateCheck.addEventListener('click', checkForUpdates);
  updateClose.addEventListener('click', () => closeDialog(updateModal));

  let searchTimer = 0;
  searchInput.addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => { state.q = searchInput.value; apply(); }, 90);
  });

  sortSelect.addEventListener('change', () => { state.sort = sortSelect.value; apply(); });

  [pagerTop, pagerBottom].forEach((pager) => {
    if (!pager) return;
    pager.addEventListener('click', (event) => {
      const button = event.target.closest('button[data-page]');
      if (!button || button.disabled) return;
      const value = button.dataset.page;
      if (value === 'prev') goToPage(state.page - 1);
      else if (value === 'next') goToPage(state.page + 1);
      else goToPage(Number(value));
    });
  });

  resetBtn.addEventListener('click', () => {
    state.filter = 'all'; state.q = ''; state.sort = 'year';
    searchInput.value = ''; sortSelect.value = 'year';
    document.querySelectorAll('.filter').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === 'all')));
    apply();
    searchInput.focus();
  });

  if (strip) strip.addEventListener('click', (e) => {
    const link = e.target.closest('a[data-id]');
    if (!link) return;
    e.preventDefault();
    const f = DATA.find((x) => x.id === link.dataset.id);
    if (!f) return;
    fillModal(f, false);
    openDialog(modal);
  });

  grid.addEventListener('click', (e) => {
    const card = e.target.closest('.card');
    if (!card) return;
    const f = DATA.find((x) => x.id === card.dataset.id);
    if (!f) return;
    fillModal(f, false);
    openDialog(modal);
  });

  grid.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const card = e.target.closest('.card');
    if (!card) return;
    e.preventDefault();
    const f = DATA.find((x) => x.id === card.dataset.id);
    if (!f) return;
    fillModal(f, false);
    openDialog(modal);
  });

  mWatch.addEventListener('click', () => {
    if (!detailId) return;
    const id = detailId;
    closeDialog(modal);
    detailId = null;
    openRating(id);
  });

  mWaitBtn.addEventListener('click', () => {
    if (!detailId) return;
    const id = detailId;
    closeDialog(modal);
    detailId = null;
    openWaitlist(id);
  });

  mGoodBtn.addEventListener('click', () => {
    if (!detailId) return;
    const id = detailId;
    closeDialog(modal);
    detailId = null;
    openGood(id);
  });

  mTrashBtn.addEventListener('click', () => {
    if (!detailId) return;
    moveToTrash();
  });

  mRemoveBtn.addEventListener('click', async () => {
    if (!detailId) return;
    const id = detailId;
    const entry = entries[id];
    if (!entry || entry.status === 'trash') return;
    const ok = await confirmRemove(id);
    if (!ok) return;
    delete entries[id];
    deleted[id] = new Date().toISOString();
    saveLocal();
    closeDialog(modal);
    detailId = null;
    apply();
    showToast('Возвращено в общую коллекцию');

  });

  wScale.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-v]');
    if (!btn) return;
    selectedRating = Number(btn.dataset.v);
    wScale.querySelectorAll('button').forEach((b) => {
      const on = Number(b.dataset.v) === selectedRating;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', String(on));
    });
    wSave.disabled = false;
  });

  wSave.addEventListener('click', async () => {
    if (!ratingTarget || !selectedRating) return;
    const id = ratingTarget.id;
    if (!(await confirmMove(id, 'watched'))) return;
    entries[id] = {
      status: 'watched',
      rating: selectedRating,
      note: wNote.value.trim(),
      updatedAt: new Date().toISOString(),
    };
    delete deleted[id];
    saveLocal();
    closeDialog(watchModal);
    ratingTarget = null;
    apply();
    showToast('Оценка сохранена');

  });

  wRemove.addEventListener('click', async () => {
    if (!ratingTarget) return;
    const id = ratingTarget.id;
    if (!(await confirmRemove(id))) return;
    delete entries[id];
    deleted[id] = new Date().toISOString();
    saveLocal();
    closeDialog(watchModal);
    ratingTarget = null;
    apply();
    showToast('Убрано из просмотренных');

  });

  wCancel.addEventListener('click', () => { ratingTarget = null; closeDialog(watchModal); });

  waitSave.addEventListener('click', async () => {
    if (!detailId) return;
    const id = detailId;
    if (!(await confirmMove(id, 'waitlist'))) return;
    entries[id] = { status: 'waitlist', note: waitNote.value.trim(), updatedAt: new Date().toISOString() };
    delete deleted[id];
    saveLocal();
    closeDialog(waitModal);
    detailId = null;
    apply();
    showToast('Добавлено в лист ожидания');

  });

  waitRemove.addEventListener('click', async () => {
    if (!detailId) return;
    const id = detailId;
    if (!(await confirmRemove(id))) return;
    delete entries[id];
    deleted[id] = new Date().toISOString();
    saveLocal();
    closeDialog(waitModal);
    detailId = null;
    apply();
    showToast('Убрано из листа ожидания');

  });

  waitCancel.addEventListener('click', () => { detailId = null; closeDialog(waitModal); });

  goodScores.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-key][data-v]');
    if (!btn) return;
    const key = btn.dataset.key;
    const value = Number(btn.dataset.v);
    goodValues[key] = value;
    goodScores.querySelectorAll('button[data-key="' + key + '"]').forEach((b) => {
      const on = Number(b.dataset.v) === value;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', String(on));
    });
    updateGoodAvg();
  });

  goodSave.addEventListener('click', async () => {
    if (!goodTarget) return;
    const scores = {};
    for (const [key] of GOOD_CRITERIA) {
      const value = Number(goodValues[key]);
      if (!Number.isFinite(value) || value < 1 || value > 10) return;
      scores[key] = value;
    }
    const id = goodTarget.id;
    if (!(await confirmMove(id, 'good'))) return;
    entries[id] = {
      status: 'good',
      scores,
      note: goodNote.value.trim(),
      updatedAt: new Date().toISOString(),
    };
    delete deleted[id];
    saveLocal();
    closeDialog(goodModal);
    goodTarget = null;
    apply();
    showToast('Добавлено в реальную годноту');

  });

  goodRemove.addEventListener('click', async () => {
    if (!goodTarget) return;
    const id = goodTarget.id;
    if (!(await confirmRemove(id))) return;
    delete entries[id];
    deleted[id] = new Date().toISOString();
    saveLocal();
    closeDialog(goodModal);
    goodTarget = null;
    apply();
    showToast('Убрано из реальной годноты');

  });

  goodCancel.addEventListener('click', () => { goodTarget = null; closeDialog(goodModal); });

  closeBtn.addEventListener('click', () => closeDialog(modal));
  modal.querySelector('[data-close]').addEventListener('click', () => { detailId = null; closeDialog(modal); });
  [linkModal, shareModal, updateModal, watchModal, waitModal, goodModal, confirmModal].forEach((el) => {
    el.querySelectorAll('[data-close]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (el === linkModal) closeLinkModal();
        else if (el === shareModal) closeShareModal();
        else if (el === updateModal) closeDialog(updateModal);
        else if (el === watchModal) { ratingTarget = null; closeDialog(watchModal); }
        else if (el === waitModal) { detailId = null; closeDialog(waitModal); }
        else if (el === goodModal) { goodTarget = null; closeDialog(goodModal); }
        else if (el === confirmModal) resolveConfirm(false);
      });
    });
  });

  confirmOk.addEventListener('click', () => resolveConfirm(true));
  confirmCancel.addEventListener('click', () => resolveConfirm(false));

  randomBtn.addEventListener('click', pickRandom);
  randomBtn2.addEventListener('click', pickRandom);
  rerollBtn.addEventListener('click', pickRandom);

  const closeTopDialog = () => {
    if (!confirmModal.hidden) { resolveConfirm(false); return true; }
    if (!linkModal.hidden) { closeLinkModal(); return true; }
    if (!shareModal.hidden) { closeShareModal(); return true; }
    if (!updateModal.hidden) { closeDialog(updateModal); return true; }
    if (!watchModal.hidden) { ratingTarget = null; closeDialog(watchModal); return true; }
    if (!waitModal.hidden) { detailId = null; closeDialog(waitModal); return true; }
    if (!goodModal.hidden) { goodTarget = null; closeDialog(goodModal); return true; }
    if (!modal.hidden) { detailId = null; closeDialog(modal); return true; }
    return false;
  };

  // Android back closes an open sheet first instead of leaving the app.
  const nativeApp = window.Capacitor?.Plugins?.App;
  if (nativeApp?.addListener) {
    nativeApp.addListener('backButton', () => {
      if (closeTopDialog()) return;
      nativeApp.minimizeApp();
    });
    nativeApp.addListener('appUrlOpen', (event) => handleDeepLink(event?.url));
    if (nativeApp.getLaunchUrl) {
      nativeApp.getLaunchUrl().then((event) => {
        if (event?.url) handleDeepLink(event.url);
      }).catch(() => {});
    }
  }

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!confirmModal.hidden) { resolveConfirm(false); return; }
    if (!linkModal.hidden) { closeLinkModal(); return; }
    if (!shareModal.hidden) { closeShareModal(); return; }
    if (!updateModal.hidden) { closeDialog(updateModal); return; }
    if (!watchModal.hidden) { ratingTarget = null; closeDialog(watchModal); return; }
    if (!waitModal.hidden) { detailId = null; closeDialog(waitModal); return; }
    if (!goodModal.hidden) { goodTarget = null; closeDialog(goodModal); return; }
    if (!modal.hidden) { detailId = null; closeDialog(modal); }
  });

  apply();
  initRain();
  pushWidgetData();
})();
