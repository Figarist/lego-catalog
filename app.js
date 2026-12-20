// Disclaimer check (non-blocking bottom notice so catalog content is immediately visible)
(function() {
  const accepted = localStorage.getItem('lego_disclaimer_ok');
  const overlay = document.getElementById('disclaimerOverlay');
  if (!overlay) return;
  if (accepted) {
    overlay.classList.add('hidden');
  } else {
    const acceptBtn = document.getElementById('disclaimerAccept');
    if (acceptBtn) {
      acceptBtn.addEventListener('click', function() {
        localStorage.setItem('lego_disclaimer_ok', '1');
        overlay.classList.add('hidden');
        if (typeof triggerLegoConfetti === 'function') triggerLegoConfetti();
      });
    }
  }
})();

// Utility: Debounce
function debounce(func, delay) {
  let timeout;
  return function(...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(this, args), delay);
  };
}

// Utility: Escape HTML (including quotes for safe attribute interpolation)
function escapeHTML(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Category key constants (avoid hardcoded Ukrainian strings in logic)
const CAT_KEY_NEW = 'Нові інструкції';
const CAT_KEY_OFFICIAL = 'Офіційні інструкції LEGO';

document.addEventListener('DOMContentLoaded', () => {
  const $ = id => document.getElementById(id);
  const t = key => (I18N_DATA[LegoStore.getLang()] && I18N_DATA[LegoStore.getLang()][key]) || key;
  const formatModelsCount = n => {
    const num = Math.abs(Number(n) || 0);
    const lang = LegoStore.getLang();
    const mod10 = num % 10;
    const mod100 = num % 100;
    let form = 'many';
    if (lang === 'ko') {
      form = 'many';
    } else if (lang === 'en') {
      form = num === 1 ? 'one' : 'many';
    } else if (lang === 'pl') {
      if (num === 1) form = 'one';
      else if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) form = 'few';
    } else {
      if (mod10 === 1 && mod100 !== 11) form = 'one';
      else if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) form = 'few';
    }
    const label = t('models_count_' + form);
    return lang === 'ko' ? `${n}${label}` : `${n} ${label}`;
  };
  const gridView = $('gridView');
  const homeView = $('homeView');
  const recentSection = $('recentSection');
  const recentGrid = $('recentGrid');
  const genreGrid = $('genreGrid');
  const recommendedGrid = $('recommendedGrid');
  const grid = $('grid');
  const catList = $('categoryList');
  const searchInput = $('searchInput');
  const clearBtn = $('clearSearch');
  const titleEl = $('currentTitle');
  const emptyEl = $('empty');
  const builtCountEl = $('builtCount');
  const totalEl = $('totalCount');
  const btnGrid = $('btnGrid');

  const scrollBtn = $('scrollTop');
  const contentEl = $('content');

  // Modal elements
  const modalOverlay = $('modalOverlay');
  const modalImg = $('modalImg');
  const modalTitle = $('modalTitle');
  const modalCats = $('modalCats');
  const modalFacets = $('modalFacets');
  const modalItemActions = $('modalItemActions');
  const modalCtaGroup = $('modalCtaGroup');
  const modalOpenBtn = $('modalOpenBtn');
  const modalScratchBtn = $('modalScratchBtn');
  const modalUnavailable = $('modalUnavailable');
  const modalClose = $('modalClose');

  // About Modal elements
  const aboutOverlay = $('aboutOverlay');
  const aboutModal = $('aboutModal');
  const aboutClose = $('aboutClose');
  const aboutBtn = $('aboutBtn');
  const footerAboutLink = $('footerAboutLink');

  // Roulette elements
  const btnRandom = $('btnRandom');
  const btnCatRandom = $('btnCatRandom');
  const rouletteOverlay = $('rouletteOverlay');
  const rouletteModal = $('rouletteModal');
  const rouletteClose = $('rouletteClose');
  const rouletteSoundBtn = $('rouletteSoundBtn');
  const rouletteScopeToggle = $('rouletteScopeToggle');
  const rouletteScopeCat = $('rouletteScopeCat');
  const rouletteScopeAll = $('rouletteScopeAll');
  const rouletteWindow = $('rouletteWindow');
  const roulettePointer = $('roulettePointer');
  const rouletteStrip = $('rouletteStrip');
  const rouletteStatus = $('rouletteStatus');
  const rouletteResult = $('rouletteResult');
  const rouletteActionBtn = $('rouletteActionBtn');
  const rouletteRerollBtn = $('rouletteRerollBtn');

  // Build Timer elements
  const buildTimerOverlay = $('buildTimerOverlay');
  const buildTimerClock = $('buildTimerClock');
  const buildTimerModel = $('buildTimerModel');
  const buildTimerDoneBtn = $('buildTimerDoneBtn');
  const buildTimerReopenBtn = $('buildTimerReopenBtn');
  const buildTimerKeepBtn = $('buildTimerKeepBtn');
  const buildTimerCancelBtn = $('buildTimerCancelBtn');
  const buildFloatingBar = $('buildFloatingBar');
  const buildFloatingExpand = $('buildFloatingExpand');
  const buildFloatingClock = $('buildFloatingClock');
  const buildFloatingTitle = $('buildFloatingTitle');
  const buildFloatingDone = $('buildFloatingDone');
  const emptyEmoji = $('emptyEmoji');
  const emptyTitle = $('emptyTitle');
  const emptyText = $('emptyText');
  const emptyChips = $('emptyChips');
  const emptyActions = $('emptyActions');
  const emptyResetBtn = $('emptyResetBtn');
  const emptyRandomBtn = $('emptyRandomBtn');
  let rouletteWinningItem = null;

  const navFav = $('navFav');
  const navFavCount = $('navFavCount');
  const navBuilt = $('navBuilt');
  const navRankIcon = $('navRankIcon');
  const navRankName = $('navRankName');
  const navRankFill = $('navRankFill');
  const themeToggle = $('themeToggle');

  const filterBar = $('filterBar');
  const filterToggleBtn = $('filterToggleBtn');
  const filterActiveBadge = $('filterActiveBadge');
  const filterMobileCount = $('filterMobileCount');
  const filterTagsBtn = $('filterTagsBtn');
  const filterTagsBadge = $('filterTagsBadge');
  const filterSensorSel = $('filterSensor');
  const filterMechSel = $('filterMech');
  const filterDiffSel = $('filterDiff');
  const filterScratchBtn = $('filterScratch');
  const filterUnbuiltBtn = $('filterUnbuilt');
  const filterRatedBtn = $('filterRated');
  const filterInCatBtn = $('filterInCat');
  const filterResultCount = $('filterResultCount');
  const filterResetBtn = $('filterResetBtn');
  const activeTagsRow = $('activeTagsRow');
  const tagPickerPanel = $('tagPickerPanel');
  const tagPickerGrid = $('tagPickerGrid');
  const tagModeToggle = $('tagModeToggle');
  const tagModeAndBtn = $('tagModeAnd');
  const tagModeOrBtn = $('tagModeOr');
  const tagPickerClearBtn = $('tagPickerClear');
  const tagPickerCloseBtn = $('tagPickerClose');

  let activeCat = 'home';
  let query = '';
  let isBootstrappingUrl = false;
  const activeFilters = { unbuilt: false, rated: false, inCat: false, scratch: false, sensor: '', mech: '', diff: '', tags: [], tagMode: 'and' };

  // --- SW Update Toast ---
  function showUpdateToast(reg) {
    if (document.querySelector('.update-toast')) return;
    const toast = document.createElement('div');
    toast.className = 'update-toast';
    toast.innerHTML = `
      <div class="toast-content">
        <span data-i18n="toast_update_text">${t('toast_update_text')}</span>
        <button id="updateNow" data-i18n="toast_update_btn">${t('toast_update_btn')}</button>
      </div>
    `;
    document.body.appendChild(toast);

    toast.querySelector('#updateNow').addEventListener('click', () => {
      if (reg.waiting) {
        reg.waiting.postMessage('SKIP_WAITING');
      }
      toast.remove();
    });
  }

  function registerSW() {
    if ('serviceWorker' in navigator) {
      const hadController = Boolean(navigator.serviceWorker.controller);
      let swRefreshing = false;
      navigator.serviceWorker.register('./sw.js').then(reg => {
        // If an older SW is still waiting from a previous visit, activate it immediately
        if (reg.waiting && hadController) {
          reg.waiting.postMessage('SKIP_WAITING');
        }
        reg.addEventListener('updatefound', () => {
          const newWorker = reg.installing;
          if (!newWorker) return;
          newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'installed' && hadController && reg.waiting) {
              reg.waiting.postMessage('SKIP_WAITING');
            }
          });
        });
      }).catch(() => {
        // Service Worker unavailable (e.g. search engine inspection tools or restricted contexts)
      });

      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (!hadController || swRefreshing) return;
        swRefreshing = true;
        window.location.reload();
      });
    }
  }
  registerSW();

  // Achievement Toast
  window.addEventListener('achievementUnlocked', (e) => {
    showAchievementToast(e.detail.id);
  });

  function showAchievementToast(id) {
    const lang = LegoStore.getLang();
    const ach = ACHIEVEMENTS_DATA.find(a => a.id === id);
    if (!ach) return;
    
    triggerLegoConfetti();
    const toast = document.createElement('div');
    toast.className = 'achievement-toast';
    toast.innerHTML = `
      <img src="icons/wedy-celebrate.webp" alt="" aria-hidden="true" class="ach-wedy-img">
      <div class="ach-icon">${ach.icon}</div>
      <div class="ach-text">
        <div class="ach-label">${t('achievement_unlocked')}</div>
        <div class="ach-title">${I18N_ACHIEVEMENTS[lang][id + '_title']}</div>
      </div>
    `;
    document.body.appendChild(toast);
    
    setTimeout(() => {
      toast.classList.add('out');
      setTimeout(() => toast.remove(), 500);
    }, 4000);
  }

  function renderAchievementsGrid() {
    const unlocked = LegoStore.getUnlockedAchievements();
    const lang = LegoStore.getLang();
    const rankInfo = LegoStore.getRankInfo();
    const container = document.createElement('div');
    container.className = 'badges-container';

    const currentRankLabel = t('rank_' + rankInfo.current.id);
    const nextHint = rankInfo.next
      ? t('rank_next_hint').replace('{n}', rankInfo.remaining).replace('{next}', t('rank_' + rankInfo.next.id))
      : t('rank_max_hint');

    const rankBanner = document.createElement('div');
    rankBanner.className = 'rank-card';
    const rankPose = LegoStore.getBuiltItems().length >= 5 ? 'icons/wedy-celebrate.webp' : 'icons/wedy-builder.webp';
    rankBanner.innerHTML = `
      <div class="rank-card-top">
        <div class="rank-card-badge">
          <img src="${rankPose}" alt="" aria-hidden="true" class="rank-wedy-img" loading="lazy">
          <span class="rank-card-icon">${rankInfo.current.icon}</span>
          <div>
            <div class="rank-card-kicker">${escapeHTML(t('rank_card_label'))}</div>
            <div class="rank-card-title">${escapeHTML(currentRankLabel)}</div>
          </div>
        </div>
        <div class="rank-card-pct">${rankInfo.pct}%</div>
      </div>
      <div class="rank-progress-track"><div class="rank-progress-fill" style="width:${rankInfo.pct}%"></div></div>
      <div class="rank-card-hint">${escapeHTML(nextHint)}</div>
    `;
    container.appendChild(rankBanner);

    const header = document.createElement('h2');
    header.className = 'badges-header';
    header.textContent = t('my_badges');
    container.appendChild(header);
    
    const bGrid = document.createElement('div');
    bGrid.className = 'badges-grid';
    
    ACHIEVEMENTS_DATA.forEach(ach => {
      const isUnlocked = unlocked.includes(ach.id);
      const achI18n = I18N_ACHIEVEMENTS[lang];
      const badge = document.createElement('div');
      badge.className = 'badge-item' + (isUnlocked ? ' unlocked' : ' locked');
      badge.innerHTML = `
        <div class="badge-emoji">${ach.icon}${isUnlocked ? '' : '<span class="lock">🔒</span>'}</div>
        <div class="badge-meta">
          <div class="badge-title">${achI18n[ach.id + '_title']}</div>
          <div class="badge-desc">${achI18n[ach.id + '_desc']}</div>
        </div>
      `;
      bGrid.appendChild(badge);
    });
    
    container.appendChild(bGrid);
    return container;
  }

  function getLocalized(val) {
    return LegoStore.getLocalized(val);
  }

  // Only external (http/https) instruction links are published. Repo-relative PDF paths are never
  // deployed (*.pdf is git-ignored), so such models show an "unavailable" state instead of a dead link.
  // Keep in sync with instructionHref() in scripts/generate-pages.mjs.
  function hasOnlineInstruction(item) {
    return /^https?:\/\//i.test(item.p || '');
  }


  function getLocalizedCat(cat) {
    const lang = LegoStore.getLang();
    return (CATEGORY_MAP[cat] && CATEGORY_MAP[cat][lang]) || cat;
  }

  function updateThemeBtn() {
    if (!themeToggle) return;
    const isLight = LegoStore.getTheme() === 'light';
    themeToggle.textContent = isLight ? '🌙' : '☀️';
    themeToggle.setAttribute('aria-pressed', isLight ? 'true' : 'false');
    const label = t(isLight ? 'theme_to_dark' : 'theme_to_light');
    themeToggle.title = label;
    themeToggle.setAttribute('aria-label', label);
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = LegoStore.getTheme() === 'light' ? 'dark' : 'light';
      LegoStore.setTheme(next);
      updateThemeBtn();
      if (next === 'light' && window.WeDyBot && window.WeDyBot.notifyReaction) {
        window.WeDyBot.notifyReaction('light-theme');
      }
    });
  }

  function updateGlobalUI() {
    if (navFavCount) navFavCount.textContent = LegoStore.getFavorites().length;
    if (navFav) navFav.classList.toggle('has-items', LegoStore.getFavorites().length > 0);
    if (builtCountEl) builtCountEl.textContent = LegoStore.getBuiltItems().length;
    if (navBuilt) navBuilt.classList.toggle('has-items', LegoStore.getBuiltItems().length > 0);
    if (LegoStore.getRankInfo) {
      const rankInfo = LegoStore.getRankInfo();
      if (navRankIcon) navRankIcon.textContent = rankInfo.current.icon;
      if (navRankName) navRankName.textContent = t('rank_' + rankInfo.current.id);
      if (navRankFill) navRankFill.style.width = rankInfo.pct + '%';
    }
  }

  function updateUI() {
    const lang = LegoStore.getLang();
    document.documentElement.lang = lang;

    // SEO and Browser Tab Title
    if (I18N_DATA[lang]) {
      if (window.location.pathname.includes('legal.html')) {
        if (I18N_DATA[lang].legal_page_title) document.title = I18N_DATA[lang].legal_page_title;
      } else {
        if (I18N_DATA[lang].app_page_title) document.title = I18N_DATA[lang].app_page_title;
      }
      
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc && I18N_DATA[lang].app_meta_desc) {
        metaDesc.content = I18N_DATA[lang].app_meta_desc;
      }
    }

    // Static text
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      if (I18N_DATA[lang] && I18N_DATA[lang][key]) {
        if (el.tagName === 'INPUT') el.placeholder = I18N_DATA[lang][key];
        else el.textContent = el.dataset.n ? I18N_DATA[lang][key].replace('{n}', el.dataset.n) : I18N_DATA[lang][key];
      }
    });

    // Localized link targets (e.g. privacy policy per language)
    document.querySelectorAll('[data-i18n-href]').forEach(el => {
      const key = el.dataset.i18nHref;
      if (I18N_DATA[lang] && I18N_DATA[lang][key]) {
        el.setAttribute('href', I18N_DATA[lang][key]);
      }
    });

    // Cross-promo links on a home page carry ?ref=lego-<lang>-root; keep the label in step with the shown language
    document.querySelectorAll('a[href*="ref=lego-"]').forEach(el => {
      const href = el.getAttribute('href');
      const next = href.replace(/([?&]ref=lego-)(uk|en|pl|ru|ko)(-root)(?=$|[&#])/, `$1${lang}$3`);
      if (next !== href) el.setAttribute('href', next);
    });

    // Aria Labels and Titles (tooltips)
    document.querySelectorAll('[aria-label]').forEach(el => {
      if (el.id === 'clearSearch') el.setAttribute('aria-label', t('aria_clear'));
    });

    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      const key = el.dataset.i18nTitle;
      if (I18N_DATA[lang] && I18N_DATA[lang][key]) {
        el.title = I18N_DATA[lang][key];
      }
    });

    // Localized aria-labels
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
      const key = el.dataset.i18nAria;
      if (I18N_DATA[lang] && I18N_DATA[lang][key]) {
        el.setAttribute('aria-label', I18N_DATA[lang][key]);
      }
    });

    // Localized alt attributes
    document.querySelectorAll('[data-i18n-alt]').forEach(el => {
      const key = el.dataset.i18nAlt;
      if (I18N_DATA[lang] && I18N_DATA[lang][key]) {
        el.setAttribute('alt', I18N_DATA[lang][key]);
      }
    });

    // Localized empty-state search chips
    document.querySelectorAll('[data-search-key]').forEach(el => {
      const key = el.dataset.searchKey;
      if (I18N_DATA[lang] && I18N_DATA[lang][key]) {
        el.setAttribute('data-search', I18N_DATA[lang][key]);
      }
    });

    // Localized SEO category links
    const catPrefix = lang === 'uk' ? '' : `${lang}/`;
    document.querySelectorAll('.seo-cat-nav a.lp-cat').forEach(a => {
      const ukName = a.dataset.catUk;
      const slug = a.dataset.catSlug;
      if (!ukName || !slug) return;
      a.setAttribute('href', `${catPrefix}c/${slug}/`);
      const emoji = (typeof CATEGORY_EMOJI !== 'undefined' && CATEGORY_EMOJI[ukName]) ? CATEGORY_EMOJI[ukName] : '';
      const label = (typeof CATEGORY_MAP !== 'undefined' && CATEGORY_MAP[ukName] && CATEGORY_MAP[ukName][lang]) || ukName;
      const cntEl = a.querySelector('.lp-cnt');
      a.textContent = `${emoji ? emoji + ' ' : ''}${label} `;
      if (cntEl) a.appendChild(cntEl);
    });

    // Localized SEO popular model links
    document.querySelectorAll('.seo-popular-nav a.lp-model-link').forEach(a => {
      const idx = Number(a.dataset.modelIdx);
      const slug = a.dataset.modelSlug;
      if (Number.isNaN(idx) || !slug || typeof LEGO_DATA === 'undefined' || !LEGO_DATA[idx]) return;
      const item = LEGO_DATA[idx];
      a.setAttribute('href', `${catPrefix}m/${slug}/`);
      a.textContent = (item.t && (item.t[lang] || (lang === 'ko' ? item.t.en : '') || item.t.uk)) || a.textContent;
    });

    // Update active language dropdown
    const langCurrentCode = $('langCurrentCode');
    if (langCurrentCode) langCurrentCode.textContent = lang.toUpperCase();
    const langToggleBtn = $('langToggle');
    if (langToggleBtn) langToggleBtn.setAttribute('aria-label', `Language: ${lang.toUpperCase()}`);
    document.querySelectorAll('.lang-option').forEach(btn => {
      const isCur = btn.dataset.lang === lang;
      btn.classList.toggle('active', isCur);
      btn.setAttribute('aria-checked', isCur ? 'true' : 'false');
    });

    // Refresh dynamic content
    updateGlobalUI();
    rebuildSearchIndex();
    renderCategories();
    updateThemeBtn();
    updateRouletteSoundBtn();
    if (window.WeDyBot && window.WeDyBot.refreshLang) window.WeDyBot.refreshLang();
    if (activeCat === 'home') renderHome();
    else {
      const catEmoji = activeCat === CAT_KEY_NEW ? '🆕' : (activeCat === CAT_KEY_OFFICIAL ? '📋' : ((typeof CATEGORY_EMOJI !== 'undefined' && CATEGORY_EMOJI[activeCat]) || ''));
      switchView(activeCat, activeCat, catEmoji, { preserveQuery: true, keepTagPicker: true, skipScroll: true }); // refresh current view with localized title
    }
  }

  // Lang Dropdown Listeners
  const langToggle = $('langToggle');
  const langMenu = $('langMenu');
  function closeLangMenu() {
    if (!langToggle || !langMenu) return;
    langMenu.hidden = true;
    langToggle.setAttribute('aria-expanded', 'false');
  }
  if (langToggle && langMenu) {
    langToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const opening = langMenu.hidden;
      langMenu.hidden = !opening;
      langToggle.setAttribute('aria-expanded', opening ? 'true' : 'false');
    });
    document.addEventListener('click', (e) => {
      if (!langMenu.hidden && !e.target.closest('.lang-dropdown')) closeLangMenu();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !langMenu.hidden) {
        e.stopImmediatePropagation();
        closeLangMenu();
        langToggle.focus();
      }
    });
  }
  document.querySelectorAll('.lang-option').forEach(btn => {
    btn.addEventListener('click', () => {
      LegoStore.setLang(btn.dataset.lang);
      updateUI();
      closeLangMenu();
    });
  });

  function updateCardUI(id) {
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
      if (card.dataset.id === id) {
        // Update Built Badge
        let badge = card.querySelector('.built-badge');
        const isBuilt = LegoStore.isBuilt(id);
        if (isBuilt && !badge) {
          badge = document.createElement('div');
          badge.className = 'built-badge';
          badge.innerHTML = I18N_DATA[LegoStore.getLang()].built_badge;
          card.appendChild(badge);
        } else if (!isBuilt && badge) {
          badge.remove();
        }

        // Update Rating
        let ratingTag = card.querySelector('.card-rating');
        const val = LegoStore.getRating(id);
        if (val && !ratingTag) {
          ratingTag = document.createElement('div');
          ratingTag.className = 'card-rating';
          card.appendChild(ratingTag);
        }
        if (val) {
          ratingTag.innerHTML = '★ ' + val;
        } else if (ratingTag) {
          ratingTag.remove();
        }

        // Update Heart
        const heart = card.querySelector('.fav-btn');
        if (heart) heart.classList.toggle('active', LegoStore.isFavorite(id));
      }
    });
  }

  function triggerLegoConfetti(originX, originY) {
    const canvas = $('confettiCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = canvas.width = window.innerWidth;
    const height = canvas.height = window.innerHeight;
    
    const colors = ['#ff4757', '#ffc312', '#00d26a', '#1e90ff', '#ffffff', '#ff9f1a', '#a55eea'];
    const particles = [];
    const count = 70;
    
    const startX = originX !== undefined ? originX : width / 2;
    const startY = originY !== undefined ? originY : height * 0.45;
    
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 12 + 6;
      particles.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4,
        sizeW: Math.random() * 11 + 7,
        sizeH: Math.random() * 8 + 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        rotSpeed: (Math.random() - 0.5) * 14,
        gravity: 0.38,
        alpha: 1,
        decay: Math.random() * 0.015 + 0.012
      });
    }
    
    let animId;
    function render() {
      ctx.clearRect(0, 0, width, height);
      let activeCount = 0;
      
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (p.alpha <= 0) continue;
        activeCount++;
        
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.rotation += p.rotSpeed;
        p.alpha -= p.decay;
        
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.sizeW / 2, -p.sizeH / 2, p.sizeW, p.sizeH);
        ctx.restore();
      }
      
      if (activeCount > 0) {
        animId = requestAnimationFrame(render);
      } else {
        ctx.clearRect(0, 0, width, height);
        cancelAnimationFrame(animId);
      }
    }
    render();
  }

  function handleToggleBuilt(id, event) {
    const isNowBuilt = LegoStore.toggleBuilt(id, LEGO_DATA);
    if (isNowBuilt) {
      if (event && event.currentTarget && event.currentTarget.getBoundingClientRect) {
        const r = event.currentTarget.getBoundingClientRect();
        triggerLegoConfetti(r.left + r.width / 2, r.top + r.height / 2);
      } else {
        triggerLegoConfetti();
      }
      const navBuiltEl = $('navBuilt');
      if (navBuiltEl) {
        navBuiltEl.classList.remove('stat-pulse');
        void navBuiltEl.offsetWidth;
        navBuiltEl.classList.add('stat-pulse');
      }
      if (LegoStore.getBuiltItems().length === 1 && window.WeDyBot && window.WeDyBot.notifyReaction) {
        window.WeDyBot.notifyReaction('first-build');
      }
    }
    updateGlobalUI();
    if (currentSpotlightItem && currentSpotlightItem.p === id) renderWedySpotlight(id);
    if (activeCat === 'built') renderGrid();
    else updateCardUI(id);
  }

  function handleToggleFavorite(id, event) {
    const adding = LegoStore.toggleFavorite(id);
    if (adding && event) {
      const btn = event.currentTarget;
      btn.classList.remove('heart-pop');
      void btn.offsetWidth;
      btn.classList.add('heart-pop');
      animateFlyingHeart(btn);
    }
    if (adding && LegoStore.getFavorites().length === 3 && window.WeDyBot && window.WeDyBot.notifyReaction) {
      window.WeDyBot.notifyReaction('fav-milestone', 3);
    }
    updateGlobalUI();
    if (currentSpotlightItem && currentSpotlightItem.p === id) renderWedySpotlight(id);
    if (activeCat === 'favorites') renderGrid();
    else updateCardUI(id);
  }

  function handleSetRating(id, val) {
    LegoStore.setRating(id, val);
    updateCardUI(id);
  }

  function animateFlyingHeart(startEl) {
    const startRect = startEl.getBoundingClientRect();
    const targetEl = $('navFav');
    if (!targetEl) return;
    const endRect = targetEl.getBoundingClientRect();

    const flyer = document.createElement('div');
    flyer.className = 'flying-heart';
    flyer.textContent = '❤️';
    flyer.style.left = startRect.left + 'px';
    flyer.style.top = startRect.top + 'px';
    document.body.appendChild(flyer);

    // Force reflow
    flyer.offsetWidth;

    flyer.style.left = (endRect.left + endRect.width/2 - 10) + 'px';
    flyer.style.top = (endRect.top + endRect.height/2 - 10) + 'px';
    flyer.style.transform = 'scale(1.5) rotate(15deg)';
    flyer.style.opacity = '0';

    setTimeout(() => {
      flyer.remove();
      targetEl.classList.add('pulse');
      setTimeout(() => targetEl.classList.remove('pulse'), 800);
    }, 1200);
  }

  const UK_TRANSLIT = {
    а: 'a', б: 'b', в: 'v', г: 'h', ґ: 'g', д: 'd', е: 'e', є: ['ye', 'ie'], ж: 'zh', з: 'z', и: 'y',
    і: 'i', ї: ['yi', 'i'], й: ['y', 'i'], к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r',
    с: 's', т: 't', у: 'u', ф: 'f', х: 'kh', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'shch', ь: '', ю: ['yu', 'iu'],
    я: ['ya', 'ia'], ы: 'y', э: 'e', ё: 'yo', ъ: '', "'": '', '’': '', 'ʼ': ''
  };

  function slugifyUk(text) {
    const s = String(text || '').toLowerCase();
    let out = '';
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      const m = UK_TRANSLIT[ch];
      if (m === undefined) { out += ch; continue; }
      if (Array.isArray(m)) {
        const wordStart = i === 0 || !/[a-zа-яіїєґ'’ʼ]/.test(s[i - 1]);
        out += wordStart ? m[0] : m[1];
      } else if (ch === 'г' && s[i - 1] === 'з') {
        out += 'gh';
      } else {
        out += m;
      }
    }
    return out.normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }

  // Build category counts and slug maps
  const catCounts = {};
  const hasScratchSet = new Set();
  LEGO_DATA.forEach(item => {
    item.ac.forEach(c => { catCounts[c] = (catCounts[c] || 0) + 1; });
    const slug = slugifyUk(item.t && item.t.uk);
    if (typeof WEDO_PROGRAMS !== 'undefined' && WEDO_PROGRAMS[slug]) {
      hasScratchSet.add(item.p);
    }
  });
  const sortedCats = Object.keys(catCounts).sort((a, b) => a.localeCompare(b, 'uk'));
  const orderedTagCats = [
    ...(catCounts[CAT_KEY_NEW] ? [CAT_KEY_NEW] : []),
    ...(catCounts[CAT_KEY_OFFICIAL] ? [CAT_KEY_OFFICIAL] : []),
    ...sortedCats.filter(c => c !== CAT_KEY_NEW && c !== CAT_KEY_OFFICIAL)
  ];
  const catToSlug = {};
  const slugToCat = {};
  orderedTagCats.forEach(cat => {
    const s = slugifyUk(cat);
    catToSlug[cat] = s;
    slugToCat[s] = cat;
  });
  const isSpecificCat = (cat) => Boolean(cat && cat !== 'home' && cat !== 'all' && cat !== 'favorites' && cat !== 'built');

  totalEl.textContent = LEGO_DATA.length;

  // Pre-built search index for fast filtering
  let searchIndex = [];
  function rebuildSearchIndex() {
    searchIndex = LEGO_DATA.map(item => {
      const title = getLocalized(item.t).toLowerCase();
      const cat = getLocalizedCat(item.c).toLowerCase();
      const allCats = item.ac.map(a => getLocalizedCat(a).toLowerCase()).join(' ');
      return title + ' ' + cat + ' ' + allCats;
    });
  }
  rebuildSearchIndex();

  // Render categories in sidebar
  function renderCategories() {
    catList.innerHTML = '';
    
    // 1. Home
    const homeLi = makeCatItem('home', t('sidebar_home').replace('🏠 ', ''), '', '🏠');
    homeLi.classList.add('home-item');
    catList.appendChild(homeLi);
    
    // 2. New
    if (catCounts[CAT_KEY_NEW]) {
      catList.appendChild(makeCatItem(CAT_KEY_NEW, t('sidebar_new').replace('🆕 ', ''), catCounts[CAT_KEY_NEW], '🆕'));
    }

    // 3. Official
    if (catCounts[CAT_KEY_OFFICIAL]) {
      catList.appendChild(makeCatItem(CAT_KEY_OFFICIAL, t('sidebar_official').replace('📋 ', ''), catCounts[CAT_KEY_OFFICIAL], '📋'));
    }

    // 4. All
    catList.appendChild(makeCatItem('all', t('sidebar_all').replace('🎯 ', ''), LEGO_DATA.length, '🎯'));

    // 4b. Built / Rank shortcut on mobile (since rank pill is removed from sticky mobile header)
    const builtCount = LegoStore.getBuiltItems().length;
    const rankIcon = (LegoStore.getRankInfo && LegoStore.getRankInfo().current.icon) || '🌱';
    const builtLi = makeCatItem('built', t('nav_built'), `${builtCount}/${LEGO_DATA.length}`, rankIcon);
    builtLi.classList.add('cat-item--mobile-only');
    catList.appendChild(builtLi);

    // 5. Rest
    sortedCats.forEach(cat => {
      if (cat === CAT_KEY_NEW || cat === CAT_KEY_OFFICIAL) return; // Skip pinned
      const emoji = CATEGORY_EMOJI[cat] || '📁';
      catList.appendChild(makeCatItem(cat, getLocalizedCat(cat), catCounts[cat], emoji));
    });
    
    const favCount = LegoStore.getFavorites().length;
    if (navFavCount) navFavCount.textContent = favCount;
    if (navFav) navFav.classList.toggle('has-items', favCount > 0);
    updateGlobalUI();
  }

  function makeCatItem(key, label, count, emoji) {
    const li = document.createElement('li');
    li.className = 'cat-item' + (activeCat === key ? ' active' : '');
    li.dataset.key = key; // Add key for precise active tracking
    const countHtml = count !== '' ? '<span class="cnt">' + count + '</span>' : '';
    li.innerHTML = '<span class="cat-label"><span class="emoji">' + emoji + '</span><span class="cat-name">' + escapeHTML(label) + '</span></span>' + countHtml;
    li.addEventListener('click', () => {
      switchView(key, label, emoji);
    });
    return li;
  }

  function switchView(key, label, emoji, opts) {
    const options = opts || {};
    activeCat = key;
    if (!options.preserveQuery) {
      query = '';
      if (searchInput) searchInput.value = '';
      if (clearBtn) clearBtn.classList.add('hidden');
    }
    if (key === 'built' && !query) {
      resetAllFilters();
    }
    if (isSpecificCat(key) && activeFilters.tags.includes(key)) {
      activeFilters.tags = activeFilters.tags.filter(tag => tag !== key);
    }
    if (!options.keepTagPicker) {
      closeTagPicker();
    }
    if (filterBar && !options.keepTagPicker) {
      filterBar.classList.remove('is-open');
      if (filterToggleBtn) filterToggleBtn.setAttribute('aria-expanded', 'false');
    }
    
    document.querySelectorAll('.cat-item').forEach(el => el.classList.remove('active'));
    const activeItem = document.querySelector(`.cat-item[data-key="${key}"]`);
    if (activeItem) activeItem.classList.add('active');

    const showCatRandom = key !== 'home' && key !== 'all' && key !== 'built';
    if (btnCatRandom) btnCatRandom.classList.toggle('hidden', !showCatRandom);

    if (key === 'home') {
      homeView.classList.remove('hidden');
      gridView.classList.add('hidden');
      renderHome();
      syncFiltersToURL();
    } else {
      homeView.classList.add('hidden');
      gridView.classList.remove('hidden');
      
      let viewTitle = '';
      if (key === 'all') viewTitle = t('view_all');
      else if (key === 'favorites') viewTitle = t('view_favorites');
      else if (key === 'built') viewTitle = t('view_built');
      else viewTitle = (emoji ? emoji + ' ' : '') + getLocalizedCat(label);
      
      titleEl.textContent = viewTitle;
      renderGrid();
    }
    if (!options.skipScroll) {
      if (window.innerWidth <= 900) contentEl.scrollTo({ top: 0, behavior: 'smooth' });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  // Header Fav click
  if (navFav) {
    navFav.addEventListener('click', () => {
      switchView('favorites', t('view_favorites'), '❤️');
    });
  }

  if (navBuilt) {
    navBuilt.addEventListener('click', () => {
      switchView('built', t('view_built'), '✅');
    });
  }

  let currentSpotlightItem = null;
  const wedySpotlightSection = $('wedySpotlightSection');
  const wedySpotlightAvatar = $('wedySpotlightAvatar');
  const wedySpotlightSpeech = $('wedySpotlightSpeech');
  const wedySpotlightThumb = $('wedySpotlightThumb');
  const wedySpotlightTitle = $('wedySpotlightTitle');
  const wedySpotlightCat = $('wedySpotlightCat');
  const wedySpotlightOpen = $('wedySpotlightOpen');
  const wedySpotlightNext = $('wedySpotlightNext');
  const wedySpotlightModelBtn = $('wedySpotlightModelBtn');

  function renderWedySpotlight(excludeId) {
    if (!wedySpotlightSection || !window.WeDyBot || !window.WeDyBot.pickFreshModel) return;
    const item = window.WeDyBot.pickFreshModel(excludeId);
    if (!item) {
      wedySpotlightSection.classList.add('hidden');
      currentSpotlightItem = null;
      return;
    }
    currentSpotlightItem = item;
    wedySpotlightSection.classList.remove('hidden');
    const titleText = getLocalized(item.t);
    const catText = getLocalizedCat(item.c);
    if (wedySpotlightSpeech) wedySpotlightSpeech.textContent = window.WeDyBot.getSpotlightText(titleText);
    if (wedySpotlightTitle) wedySpotlightTitle.textContent = titleText;
    if (wedySpotlightCat) wedySpotlightCat.textContent = (CATEGORY_EMOJI[item.c] ? CATEGORY_EMOJI[item.c] + ' ' : '') + catText;
    if (wedySpotlightThumb) {
      if (item.i) {
        wedySpotlightThumb.innerHTML = `<img src="${escapeHTML(item.i)}" alt="${escapeHTML(titleText)}" loading="lazy">`;
      } else {
        wedySpotlightThumb.innerHTML = '<span aria-hidden="true">📋</span>';
      }
    }
    if (wedySpotlightAvatar) {
      wedySpotlightAvatar.classList.remove('wedy-pop');
      void wedySpotlightAvatar.offsetWidth;
      wedySpotlightAvatar.classList.add('wedy-pop');
    }
  }

  if (wedySpotlightOpen) {
    wedySpotlightOpen.addEventListener('click', () => {
      if (currentSpotlightItem) openModal(currentSpotlightItem);
    });
  }
  if (wedySpotlightModelBtn) {
    wedySpotlightModelBtn.addEventListener('click', () => {
      if (currentSpotlightItem) openModal(currentSpotlightItem);
    });
  }
  if (wedySpotlightNext) {
    wedySpotlightNext.addEventListener('click', () => {
      renderWedySpotlight(currentSpotlightItem ? currentSpotlightItem.p : null);
    });
  }

  function renderRecent() {
    if (!recentSection || !recentGrid || !LegoStore.getRecent) return;
    const recentIds = LegoStore.getRecent();
    const recentItems = recentIds.map(id => LEGO_DATA.find(x => x.p === id)).filter(Boolean);
    recentSection.classList.toggle('hidden', recentItems.length === 0);
    if (recentItems.length > 0) {
      renderSimpleGrid(recentGrid, recentItems);
    }
  }

  // Render Home Hub
  function renderHome() {
    renderWedySpotlight(currentSpotlightItem ? currentSpotlightItem.p : null);
    renderRecent();

    // Genres: Top 8 categories by count
    const topCats = [...sortedCats].sort((a, b) => catCounts[b] - catCounts[a]).slice(0, 8);
    genreGrid.innerHTML = '';
    topCats.forEach(cat => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'genre-card';
      const emoji = CATEGORY_EMOJI[cat] || '📁';
      const catTitle = getLocalizedCat(cat);
      btn.innerHTML = `<div class="genre-emoji" aria-hidden="true">${emoji}</div><div class="genre-name">${escapeHTML(catTitle)}</div><div class="genre-count">${escapeHTML(formatModelsCount(catCounts[cat]))}</div>`;
      btn.addEventListener('click', () => switchView(cat, cat, emoji));
      genreGrid.appendChild(btn);
    });

    renderSimpleGrid(recommendedGrid, getRecommended(10));
  }

  // Recommended: no randomness. Models from the themes the visitor opened, liked or built
  // (newest first), skipping what they already built or just saw; otherwise a fixed starter set.
  const BROAD_CATS = new Set(['Нові інструкції', 'Різне']);
  function getRecommended(limit) {
    const byId = new Map(LEGO_DATA.map(x => [x.p, x]));
    const seen = new Set([...LegoStore.getRecent(), ...LegoStore.getBuiltItems()]);
    const themes = [];
    [...LegoStore.getRecent(), ...LegoStore.getFavorites().slice().reverse(), ...LegoStore.getBuiltItems().slice().reverse()]
      .forEach(id => {
        const it = byId.get(id);
        if (!it) return;
        (it.ac || [it.c]).forEach(c => { if (!BROAD_CATS.has(c) && !themes.includes(c)) themes.push(c); });
      });
    if (!themes.length) {
      const now = new Date();
      const holidays = now.getMonth() === 11 || (now.getMonth() === 0 && now.getDate() <= 15);
      themes.push(...(holidays ? ['Новорічні'] : []), 'Роботи', 'Динозаври', 'Тварини', 'Космос', 'Механізми');
    }
    const pools = themes.map(c => LEGO_DATA.filter(x => (x.ac || [x.c]).includes(c) && !seen.has(x.p)));
    const out = [];
    const picked = new Set();
    for (let round = 0; out.length < limit && pools.some(pl => pl.length > round); round++) {
      for (const pl of pools) {
        const it = pl[round];
        if (it && !picked.has(it.p)) { picked.add(it.p); out.push(it); if (out.length >= limit) break; }
      }
    }
    return out;
  }

  function renderSimpleGrid(container, items) {
    container.innerHTML = '';
    items.forEach((item, i) => container.appendChild(createCard(item, i)));
  }

  function createCard(item, i) {
    const div = document.createElement('div');
    div.className = 'card';
    div.dataset.id = item.p; // Using path as unique ID
    div.style.animationDelay = Math.min(i * 25, 500) + 'ms';
    
    // Heart Button
    const favBtn = document.createElement('button');
    favBtn.className = 'fav-btn' + (LegoStore.isFavorite(item.p) ? ' active' : '');
    favBtn.innerHTML = '❤️';
    favBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      handleToggleFavorite(item.p, e);
    });
    div.appendChild(favBtn);

    // Built Badge
    if (LegoStore.isBuilt(item.p)) {
      const badge = document.createElement('div');
      badge.className = 'built-badge';
      badge.innerHTML = I18N_DATA[LegoStore.getLang()].built_badge;
      div.appendChild(badge);
    }

    // Rating Badge
    if (LegoStore.getRating(item.p)) {
      const rBadge = document.createElement('div');
      rBadge.className = 'card-rating';
      rBadge.innerHTML = '★ ' + LegoStore.getRating(item.p);
      div.appendChild(rBadge);
    }

    // Build Time Badge
    const savedTime = LegoStore.getBuildTime ? LegoStore.getBuildTime(item.p) : 0;
    if (savedTime > 0) {
      const tBadge = document.createElement('div');
      tBadge.className = 'card-build-time';
      tBadge.textContent = t('build_time_badge').replace('{time}', formatBuildTime(savedTime));
      div.appendChild(tBadge);
    }

    // NEW Badge
    if (item.ac.includes(CAT_KEY_NEW)) {
      const newBadge = document.createElement('div');
      newBadge.className = 'new-badge';
      newBadge.textContent = t('new_badge');
      div.appendChild(newBadge);
    }

    div.addEventListener('click', () => openModal(item));

    const imgDiv = document.createElement('div');
    imgDiv.className = 'card-img';
    if (item.i) {
      const img = document.createElement('img');
      img.loading = 'lazy';
      img.decoding = 'async';
      img.alt = getLocalized(item.t);
      img.src = item.i;
      img.onerror = function() {
        this.parentElement.innerHTML = `<div class="no-img"><span class="no-img-icon">📋</span>${t('label_instruction')}</div>`;
      };
      imgDiv.appendChild(img);
    } else {
      imgDiv.innerHTML = `<div class="no-img"><span class="no-img-icon">📋</span>${t('label_official')}</div>`;
    }

    const online = hasOnlineInstruction(item);
    if (online) {
      const badge = document.createElement('div');
      badge.className = 'play-badge';
      badge.textContent = '▶';
      div.appendChild(badge);
    } else {
      div.classList.add('is-unavailable');
    }

    const body = document.createElement('div');
    body.className = 'card-body';
    const titleText = getLocalized(item.t);
    const catText = online ? getLocalizedCat(item.c) : t('instruction_unavailable');
    body.innerHTML = `<div class="card-title" title="${escapeHTML(titleText)}">${escapeHTML(titleText)}</div><div class="card-cat">${escapeHTML(catText)}</div>`;

    div.appendChild(imgDiv);
    div.appendChild(body);
    return div;
  }

  function getTagEmoji(cat) {
    if (cat === CAT_KEY_NEW) return '🆕';
    if (cat === CAT_KEY_OFFICIAL) return '📋';
    return (typeof CATEGORY_EMOJI !== 'undefined' && CATEGORY_EMOJI[cat]) || '🏷️';
  }

  function closeTagPicker(restoreFocus) {
    if (!tagPickerPanel || tagPickerPanel.hidden) return;
    tagPickerPanel.hidden = true;
    if (filterTagsBtn) {
      filterTagsBtn.setAttribute('aria-expanded', 'false');
      filterTagsBtn.classList.remove('is-open');
      if (restoreFocus) filterTagsBtn.focus();
    }
  }

  function openTagPicker() {
    if (!tagPickerPanel) return;
    tagPickerPanel.hidden = false;
    if (filterTagsBtn) {
      filterTagsBtn.setAttribute('aria-expanded', 'true');
      filterTagsBtn.classList.add('is-open');
    }
    const baseItems = getFiltered({ ignoreTags: true });
    const filteredItems = applyTagFilter(baseItems);
    renderTagPicker(baseItems, filteredItems);
  }

  function resetAllFilters() {
    activeFilters.unbuilt = false;
    activeFilters.rated = false;
    activeFilters.inCat = false;
    activeFilters.scratch = false;
    activeFilters.sensor = '';
    activeFilters.mech = '';
    activeFilters.diff = '';
    activeFilters.tags = [];
    activeFilters.tagMode = 'and';
    closeTagPicker();
  }

  function syncFiltersToURL() {
    if (isBootstrappingUrl || !window.history || !window.history.replaceState) return;
    const url = new URL(window.location.href);
    const params = url.searchParams;
    const filterKeys = ['cat', 'tags', 'mode', 'scratch', 'sensor', 'mech', 'diff', 'unbuilt', 'rated', 'incat', 'q'];
    filterKeys.forEach(k => params.delete(k));

    const hasSpecific = isSpecificCat(activeCat);
    const anyFilter = activeFilters.tags.length > 0 || activeFilters.scratch || activeFilters.unbuilt ||
      activeFilters.rated || Boolean(activeFilters.sensor) || Boolean(activeFilters.mech) ||
      Boolean(activeFilters.diff) || Boolean(query);

    if (activeCat !== 'home' || anyFilter) {
      if (activeCat === 'all' || activeCat === 'favorites' || activeCat === 'built') {
        params.set('cat', activeCat);
      } else if (hasSpecific && catToSlug[activeCat]) {
        params.set('cat', catToSlug[activeCat]);
      }
      if (activeFilters.tags.length > 0) {
        const tagSlugs = activeFilters.tags.map(c => catToSlug[c]).filter(Boolean);
        if (tagSlugs.length > 0) params.set('tags', tagSlugs.join(','));
        if (activeFilters.tagMode === 'or' && tagSlugs.length >= 2) params.set('mode', 'or');
      }
      if (activeFilters.scratch) params.set('scratch', '1');
      if (activeFilters.sensor) params.set('sensor', activeFilters.sensor);
      if (activeFilters.mech) params.set('mech', activeFilters.mech);
      if (activeFilters.diff) params.set('diff', activeFilters.diff);
      if (activeFilters.unbuilt) params.set('unbuilt', '1');
      if (activeFilters.rated) params.set('rated', '1');
      if (activeFilters.inCat && query && hasSpecific) params.set('incat', '1');
      if (query) params.set('q', query);
    }

    const nextUrl = url.pathname + (params.toString() ? '?' + params.toString() : '') + url.hash;
    const currUrl = window.location.pathname + window.location.search + window.location.hash;
    if (nextUrl !== currUrl) {
      window.history.replaceState(null, '', nextUrl);
    }
  }

  function renderActiveTagPills() {
    if (!activeTagsRow) return;
    const tags = activeFilters.tags;
    if (tags.length === 0) {
      activeTagsRow.innerHTML = '';
      activeTagsRow.classList.add('hidden');
      return;
    }
    activeTagsRow.classList.remove('hidden');
    activeTagsRow.innerHTML = '';
    const frag = document.createDocumentFragment();

    if (tags.length >= 2) {
      const modePill = document.createElement('button');
      modePill.type = 'button';
      modePill.className = 'active-tag-mode-pill';
      modePill.textContent = activeFilters.tagMode === 'or' ? t('filter_tag_mode_or') : t('filter_tag_mode_and');
      modePill.setAttribute('aria-label', t('aria_tag_mode'));
      modePill.addEventListener('click', () => {
        activeFilters.tagMode = activeFilters.tagMode === 'or' ? 'and' : 'or';
        renderGrid();
      });
      frag.appendChild(modePill);
    }

    tags.forEach(tag => {
      const pill = document.createElement('button');
      pill.type = 'button';
      pill.className = 'active-tag-pill';
      const label = getLocalizedCat(tag);
      pill.setAttribute('aria-label', `${t('aria_remove_tag')}: ${label}`);
      pill.innerHTML = `<span aria-hidden="true">${getTagEmoji(tag)}</span><span>${escapeHTML(label)}</span><span class="active-tag-x" aria-hidden="true">&times;</span>`;
      pill.addEventListener('click', () => {
        activeFilters.tags = activeFilters.tags.filter(x => x !== tag);
        renderGrid();
      });
      frag.appendChild(pill);
    });

    activeTagsRow.appendChild(frag);
  }

  function renderTagPicker(baseItems, filteredItems) {
    if (!tagPickerGrid) return;
    const base = baseItems || getFiltered({ ignoreTags: true });
    const curr = filteredItems || applyTagFilter(base);
    const hasMulti = activeFilters.tags.length >= 2;

    if (tagModeToggle) tagModeToggle.classList.toggle('hidden', !hasMulti);
    if (tagModeAndBtn) {
      const isAnd = activeFilters.tagMode !== 'or';
      tagModeAndBtn.classList.toggle('active', isAnd);
      tagModeAndBtn.setAttribute('aria-pressed', isAnd ? 'true' : 'false');
    }
    if (tagModeOrBtn) {
      const isOr = activeFilters.tagMode === 'or';
      tagModeOrBtn.classList.toggle('active', isOr);
      tagModeOrBtn.setAttribute('aria-pressed', isOr ? 'true' : 'false');
    }
    if (tagPickerClearBtn) {
      tagPickerClearBtn.classList.toggle('hidden', activeFilters.tags.length === 0);
    }

    const baseCounts = {};
    base.forEach(item => {
      item.ac.forEach(c => { baseCounts[c] = (baseCounts[c] || 0) + 1; });
    });
    const currCounts = {};
    curr.forEach(item => {
      item.ac.forEach(c => { currCounts[c] = (currCounts[c] || 0) + 1; });
    });

    const isBaseScopeCat = isSpecificCat(activeCat) && (!query || activeFilters.inCat);

    tagPickerGrid.innerHTML = '';
    const frag = document.createDocumentFragment();
    orderedTagCats.forEach(cat => {
      const isBase = isBaseScopeCat && cat === activeCat;
      const isSelected = activeFilters.tags.includes(cat);
      let cnt = 0;
      if (isBase) {
        cnt = curr.length;
      } else if (activeFilters.tags.length === 0 || activeFilters.tagMode === 'or') {
        cnt = baseCounts[cat] || 0;
      } else {
        cnt = currCounts[cat] || 0;
      }

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tag-option-btn' +
        (isSelected ? ' active' : '') +
        (isBase ? ' is-base-cat' : '') +
        (!isSelected && !isBase && cnt === 0 ? ' is-empty' : '');
      btn.setAttribute('aria-pressed', (isSelected || isBase) ? 'true' : 'false');
      if (isBase) btn.disabled = true;

      const label = getLocalizedCat(cat);
      const badgeText = isBase ? t('filter_tag_base_hint') : String(cnt);
      btn.innerHTML = `<span class="tag-option-label"><span aria-hidden="true">${getTagEmoji(cat)}</span><span>${escapeHTML(label)}</span></span><span class="tag-option-cnt">${escapeHTML(badgeText)}</span>`;

      if (!isBase) {
        btn.addEventListener('click', () => {
          if (activeFilters.tags.includes(cat)) {
            activeFilters.tags = activeFilters.tags.filter(x => x !== cat);
          } else {
            activeFilters.tags = [...activeFilters.tags, cat];
          }
          renderGrid();
        });
      }
      frag.appendChild(btn);
    });
    tagPickerGrid.appendChild(frag);
  }

  function syncFilterBarUI(count, baseItems, filteredItems) {
    if (!filterBar) return;
    const isBuiltTab = activeCat === 'built' && !query;
    filterBar.classList.toggle('hidden', isBuiltTab);
    if (isBuiltTab) return;

    const hasSpecificCat = Boolean(query && isSpecificCat(activeCat));
    if (filterInCatBtn) {
      filterInCatBtn.classList.toggle('hidden', !hasSpecificCat);
      if (hasSpecificCat) {
        filterInCatBtn.textContent = t('filter_in_cat') + ': ' + getLocalizedCat(activeCat);
      }
      filterInCatBtn.classList.toggle('active', activeFilters.inCat);
      filterInCatBtn.setAttribute('aria-pressed', activeFilters.inCat ? 'true' : 'false');
    }
    if (filterScratchBtn) {
      filterScratchBtn.classList.toggle('active', activeFilters.scratch);
      filterScratchBtn.setAttribute('aria-pressed', activeFilters.scratch ? 'true' : 'false');
    }
    if (filterUnbuiltBtn) {
      filterUnbuiltBtn.classList.toggle('active', activeFilters.unbuilt);
      filterUnbuiltBtn.setAttribute('aria-pressed', activeFilters.unbuilt ? 'true' : 'false');
    }
    if (filterRatedBtn) {
      filterRatedBtn.classList.toggle('active', activeFilters.rated);
      filterRatedBtn.setAttribute('aria-pressed', activeFilters.rated ? 'true' : 'false');
    }
    if (filterTagsBtn) {
      filterTagsBtn.classList.toggle('active', activeFilters.tags.length > 0);
    }
    if (filterTagsBadge) {
      filterTagsBadge.textContent = String(activeFilters.tags.length);
      filterTagsBadge.classList.toggle('hidden', activeFilters.tags.length === 0);
    }
    if (filterSensorSel) {
      filterSensorSel.value = activeFilters.sensor;
      filterSensorSel.classList.toggle('active', Boolean(activeFilters.sensor));
    }
    if (filterMechSel) {
      filterMechSel.value = activeFilters.mech;
      filterMechSel.classList.toggle('active', Boolean(activeFilters.mech));
    }
    if (filterDiffSel) {
      filterDiffSel.value = activeFilters.diff;
      filterDiffSel.classList.toggle('active', Boolean(activeFilters.diff));
    }

    renderActiveTagPills();
    if (tagPickerPanel && !tagPickerPanel.hidden) {
      renderTagPicker(baseItems, filteredItems);
    }

    const activeCount = activeFilters.tags.length + (activeFilters.scratch ? 1 : 0) + (activeFilters.unbuilt ? 1 : 0) + (activeFilters.rated ? 1 : 0) + (activeFilters.sensor ? 1 : 0) + (activeFilters.mech ? 1 : 0) + (activeFilters.diff ? 1 : 0) + ((hasSpecificCat && activeFilters.inCat) ? 1 : 0);
    const anyActive = activeCount > 0;
    if (filterResetBtn) filterResetBtn.classList.toggle('hidden', !anyActive);
    const countText = formatModelsCount(count);
    if (filterResultCount) filterResultCount.textContent = countText;
    if (filterMobileCount) filterMobileCount.textContent = countText;
    if (filterActiveBadge) {
      filterActiveBadge.textContent = String(activeCount);
      filterActiveBadge.classList.toggle('hidden', !anyActive);
    }
    if (filterToggleBtn) filterToggleBtn.classList.toggle('has-active', anyActive);
    if (btnCatRandom) {
      const showCatRandom = activeCat !== 'built' &&
        ((activeCat !== 'home' && activeCat !== 'all') || anyActive || Boolean(query)) && count > 0;
      btnCatRandom.classList.toggle('hidden', !showCatRandom);
    }
  }

  if (filterToggleBtn && filterBar) {
    filterToggleBtn.addEventListener('click', () => {
      const isOpen = filterBar.classList.toggle('is-open');
      filterToggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      if (!isOpen) closeTagPicker();
    });
  }

  if (filterTagsBtn && tagPickerPanel) {
    filterTagsBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (tagPickerPanel.hidden) openTagPicker();
      else closeTagPicker();
    });
    if (tagPickerCloseBtn) {
      tagPickerCloseBtn.addEventListener('click', () => closeTagPicker(true));
    }
    if (tagPickerClearBtn) {
      tagPickerClearBtn.addEventListener('click', () => {
        activeFilters.tags = [];
        activeFilters.tagMode = 'and';
        renderGrid();
      });
    }
    [tagModeAndBtn, tagModeOrBtn].forEach(btn => {
      if (!btn) return;
      btn.addEventListener('click', () => {
        activeFilters.tagMode = btn.dataset.mode === 'or' ? 'or' : 'and';
        renderGrid();
      });
    });
    document.addEventListener('click', (e) => {
      if (!tagPickerPanel.hidden && !e.target.closest('#tagPickerPanel') && !e.target.closest('#filterTagsBtn')) {
        closeTagPicker();
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !tagPickerPanel.hidden) {
        e.stopImmediatePropagation();
        closeTagPicker(true);
      }
    });
  }

  [filterScratchBtn, filterUnbuiltBtn, filterRatedBtn, filterInCatBtn].forEach(btn => {
    if (!btn) return;
    btn.addEventListener('click', () => {
      const key = btn.dataset.filter;
      if (key === 'scratch') activeFilters.scratch = !activeFilters.scratch;
      else if (key === 'unbuilt') activeFilters.unbuilt = !activeFilters.unbuilt;
      else if (key === 'rated') activeFilters.rated = !activeFilters.rated;
      else if (key === 'incat') {
        activeFilters.inCat = !activeFilters.inCat;
        if (activeFilters.inCat && isSpecificCat(activeCat) && activeFilters.tags.includes(activeCat)) {
          activeFilters.tags = activeFilters.tags.filter(tag => tag !== activeCat);
        }
      }
      renderGrid();
    });
  });

  if (filterSensorSel) {
    filterSensorSel.addEventListener('change', () => {
      activeFilters.sensor = filterSensorSel.value;
      renderGrid();
    });
  }
  if (filterMechSel) {
    filterMechSel.addEventListener('change', () => {
      activeFilters.mech = filterMechSel.value;
      renderGrid();
    });
  }
  if (filterDiffSel) {
    filterDiffSel.addEventListener('change', () => {
      activeFilters.diff = filterDiffSel.value;
      renderGrid();
    });
  }

  if (filterResetBtn) {
    filterResetBtn.addEventListener('click', () => {
      resetAllFilters();
      renderGrid();
    });
  }

  function getModelPageUrl(item) {
    const lang = LegoStore.getLang();
    const prefix = lang === 'uk' ? '' : `${lang}/`;
    const slug = slugifyUk(item && item.t && item.t.uk);
    const base = window.location.origin + window.location.pathname.replace(/index\.html$/, '');
    return new URL(`${prefix}m/${slug}/`, base.endsWith('/') ? base : base + '/').toString();
  }

  function getModelFacets(item) {
    const name = ((item.t && item.t.uk) || '') + ' ' + ((item.t && item.t.en) || '');
    const lower = name.toLowerCase();
    const cats = item.ac || [item.c];
    const slug = slugifyUk(item.t && item.t.uk);
    const progCode = (typeof WEDO_PROGRAMS !== 'undefined' && WEDO_PROGRAMS[slug] && WEDO_PROGRAMS[slug].code) || '';

    let sensor = 'motor';
    if (cats.includes('Моделі без смартхаба') || cats.includes('Міні-моделі') || /без смартхаба|без мотора/.test(lower)) {
      sensor = 'none';
    } else if (/\btilted\b/.test(progCode)) {
      sensor = 'tilt';
    } else if (/distance/.test(progCode)) {
      sensor = 'motion';
    }

    let mech = 'gears';
    if (cats.includes('Крокуючі') || /крокуюч|walking|at-at|at-st|павук|spider|кенгуру|динозавр|тиранозавр|зауропод/.test(lower)) {
      mech = 'walking';
    } else if (cats.includes('Літаки, вертольоти') || cats.includes('Птахи') || /вертоліт|літак|аероплан|біплан|гідроплан|квадрокоптер|конвертоплан|вентилятор|млин|бабка|муха|бджола|птах|сова|папуга|helicopter|airplane|plane|fan|dragonfly/.test(lower)) {
      mech = 'wings';
    } else if (cats.includes('Автомобілі, мотоцикли') || cats.includes('Транспорт') || /автомобіль|машин|баггі|джип|мотоцикл|трактор|поїзд|паровоз|експрес|тролейбус|автобус|тягач|самоскид|навантажувач|на колесах|car|buggy|truck|train|tractor|wheels/.test(lower)) {
      mech = 'wheels';
    }

    let diff = '2';
    if (cats.includes('Міні-моделі') || cats.includes('Моделі без смартхаба') || /маленьк|прост|пласк|міні|small|flat|little/.test(lower)) {
      diff = '1';
    } else if (cats.includes('Моделі для змагань') || cats.includes('Спецтехніка') || /двомоторн|сортувальник|маніпулятор|баштовий кран|сумо|високий|at-at|twin-motor|crane|sumo|sorting|tall/.test(lower)) {
      diff = '3';
    }

    return { sensor, mech, diff };
  }

  const modelFacets = LEGO_DATA.map(item => getModelFacets(item));

  function applyTagFilter(list) {
    const tags = activeFilters.tags;
    if (!tags || tags.length === 0) return list;
    if (activeFilters.tagMode === 'or') {
      return list.filter(item => tags.some(tag => item.ac.includes(tag)));
    }
    return list.filter(item => tags.every(tag => item.ac.includes(tag)));
  }

  // Filter
  function getFiltered(opts) {
    const ignoreTags = Boolean(opts && opts.ignoreTags);
    const isBuiltTab = activeCat === 'built' && !query;
    const base = LEGO_DATA.filter((item, idx) => {
      if (query) {
        if (!searchIndex[idx].includes(query)) return false;
        if (activeCat === 'favorites' && !LegoStore.isFavorite(item.p)) return false;
        if (activeCat === 'built' && !LegoStore.isBuilt(item.p)) return false;
        if (activeFilters.inCat && isSpecificCat(activeCat)) {
          if (!item.ac.includes(activeCat)) return false;
        }
      } else {
        if (activeCat === 'favorites' && !LegoStore.isFavorite(item.p)) return false;
        else if (activeCat === 'built' && !LegoStore.isBuilt(item.p)) return false;
        else if (isSpecificCat(activeCat) && !item.ac.includes(activeCat)) return false;
      }

      if (isBuiltTab) return true;

      if (activeFilters.scratch && !hasScratchSet.has(item.p)) return false;
      if (activeFilters.unbuilt && LegoStore.isBuilt(item.p)) return false;
      if (activeFilters.rated && LegoStore.getRating(item.p) <= 0) return false;
      if (activeFilters.sensor || activeFilters.mech || activeFilters.diff) {
        const f = modelFacets[idx];
        if (activeFilters.sensor && f.sensor !== activeFilters.sensor) return false;
        if (activeFilters.mech && f.mech !== activeFilters.mech) return false;
        if (activeFilters.diff && f.diff !== activeFilters.diff) return false;
      }
      return true;
    });
    return (ignoreTags || isBuiltTab) ? base : applyTagFilter(base);
  }

  // Render grid for specific category or search
  function renderGrid() {
    const baseItems = getFiltered({ ignoreTags: true });
    const items = applyTagFilter(baseItems);
    syncFilterBarUI(items.length, baseItems, items);
    syncFiltersToURL();
    grid.innerHTML = '';

    if (activeCat === 'built') {
      emptyEl.classList.add('hidden');
      const fragment = document.createDocumentFragment();
      fragment.appendChild(renderAchievementsGrid());
      
      if (items.length === 0) {
        const emptyPrompt = document.createElement('div');
        emptyPrompt.className = 'built-empty-prompt';
        emptyPrompt.innerHTML = `
          <div class="built-empty-icon"><img src="icons/wedy-builder.webp" alt="WeDy" class="wedy-empty-img" loading="lazy"></div>
          <div class="built-empty-title">${t('empty_built_title')}</div>
          <div class="built-empty-desc">${t('empty_built_text')}</div>
          <button class="empty-action-btn empty-action-btn-accent" id="builtExploreBtn">${t('empty_built_btn')}</button>
        `;
        const exploreBtn = emptyPrompt.querySelector('#builtExploreBtn');
        if (exploreBtn) {
          exploreBtn.onclick = () => switchView('home', 'home', '🏠');
        }
        fragment.appendChild(emptyPrompt);
      } else {
        items.forEach((item, i) => {
          fragment.appendChild(createCard(item, i));
        });
      }
      grid.appendChild(fragment);
      return;
    }

    if (activeCat === 'favorites' && items.length === 0 && !query && !hasActiveNonQueryFilters()) {
      emptyEl.classList.remove('hidden');
      const emptyMascotImg = $('emptyMascotImg');
      if (emptyMascotImg) emptyMascotImg.src = 'icons/wedy-wave.webp';
      else if (emptyEmoji) emptyEmoji.textContent = '❤️';
      if (emptyTitle) emptyTitle.textContent = t('empty_fav_title');
      if (emptyText) emptyText.textContent = t('empty_fav_text');
      if (emptyChips) emptyChips.classList.add('hidden');
      if (emptyResetBtn) emptyResetBtn.classList.add('hidden');
      if (emptyRandomBtn) {
        emptyRandomBtn.classList.remove('hidden');
        emptyRandomBtn.textContent = t('empty_fav_btn');
        emptyRandomBtn.onclick = () => switchView('all', t('view_all'), '🎯');
      }
      return;
    }

    if (items.length === 0) {
      emptyEl.classList.remove('hidden');
      const emptyMascotImg = $('emptyMascotImg');
      if (emptyMascotImg) emptyMascotImg.src = 'icons/wedy-thinking.webp';
      else if (emptyEmoji) emptyEmoji.textContent = '🤔';
      if (emptyTitle) emptyTitle.textContent = t('empty_search_title') || t('empty_title');
      if (emptyText) emptyText.textContent = t('empty_search_text') || t('empty_text');
      if (emptyChips) emptyChips.classList.remove('hidden');
      if (emptyResetBtn) {
        emptyResetBtn.classList.remove('hidden');
        emptyResetBtn.textContent = t('empty_reset_btn');
        emptyResetBtn.onclick = () => {
          if (searchInput) searchInput.value = '';
          if (clearBtn) clearBtn.classList.add('hidden');
          resetAllFilters();
          switchView('all', t('view_all'), '🎯');
        };
      }
      if (emptyRandomBtn) {
        emptyRandomBtn.classList.remove('hidden');
        emptyRandomBtn.textContent = t('empty_random_btn');
        emptyRandomBtn.onclick = () => {
          query = '';
          if (searchInput) searchInput.value = '';
          if (clearBtn) clearBtn.classList.add('hidden');
          renderGrid();
          startRoulette();
        };
      }
      return;
    }

    emptyEl.classList.add('hidden');
    const fragment = document.createDocumentFragment();
    items.forEach((item, i) => {
      fragment.appendChild(createCard(item, i));
    });
    grid.appendChild(fragment);
  }

  // === MODAL ===
  function openModal(item) {
    if (LegoStore.addRecent) {
      LegoStore.addRecent(item.p);
      if (activeCat === 'home') renderRecent();
    }
    const lang = LegoStore.getLang();
    if (item.i) {
      modalImg.innerHTML = `<img src="${escapeHTML(item.i)}" alt="${escapeHTML(getLocalized(item.t))}">`;
    } else {
      modalImg.innerHTML = `<div class="no-img"><span class="no-img-icon">📋</span><br>${escapeHTML(t('label_official_full'))}</div>`;
    }
    modalTitle.textContent = getLocalized(item.t);
    modalCats.innerHTML = '';
    if (modalFacets) modalFacets.innerHTML = '';
    if (modalItemActions) modalItemActions.innerHTML = '';
    item.ac.forEach(cat => {
      const catEmoji = CATEGORY_EMOJI[cat] || '📁';
      const tag = document.createElement('button');
      tag.type = 'button';
      tag.className = 'modal-cat-tag';
      tag.textContent = catEmoji + ' ' + getLocalizedCat(cat);
      tag.addEventListener('click', () => {
        closeModal();
        switchView(cat, getLocalizedCat(cat), catEmoji);
      });
      modalCats.appendChild(tag);
    });

    // Read-only electronics, mechanism & difficulty badges
    if (modalFacets) {
      const modelIdx = LEGO_DATA.indexOf(item);
      const facets = modelIdx >= 0 ? modelFacets[modelIdx] : getModelFacets(item);
      const facetEntries = [
        { key: `filter_sensor_${facets.sensor}`, mod: 'sensor' },
        { key: `filter_mech_${facets.mech}`, mod: 'mech' },
        { key: `filter_diff_${facets.diff}`, mod: 'diff' }
      ];
      facetEntries.forEach(({ key, mod }) => {
        const label = t(key);
        if (!label) return;
        const badge = document.createElement('span');
        badge.className = `modal-facet-badge modal-facet-badge--${mod}`;
        badge.textContent = label;
        modalFacets.appendChild(badge);
      });
    }

    // Add Heart to Modal
    const modalFavBtn = document.createElement('button');
    modalFavBtn.type = 'button';
    const isFav = LegoStore.isFavorite(item.p);
    modalFavBtn.className = 'modal-fav-btn' + (isFav ? ' active' : '');
    modalFavBtn.setAttribute('aria-pressed', String(isFav));
    modalFavBtn.innerHTML = `<span aria-hidden="true">${isFav ? '❤️' : '🤍'}</span> ${escapeHTML(t(isFav ? 'btn_fav_added' : 'btn_fav_add'))}`;

    modalFavBtn.onclick = (e) => {
      handleToggleFavorite(item.p, e);
      const nowFav = LegoStore.isFavorite(item.p);
      modalFavBtn.classList.toggle('active', nowFav);
      modalFavBtn.setAttribute('aria-pressed', String(nowFav));
      modalFavBtn.innerHTML = `<span aria-hidden="true">${nowFav ? '❤️' : '🤍'}</span> ${escapeHTML(t(nowFav ? 'btn_fav_added' : 'btn_fav_add'))}`;
    };
    if (modalItemActions) modalItemActions.appendChild(modalFavBtn);

    // Add Share to Modal
    const modalShareBtn = document.createElement('button');
    modalShareBtn.type = 'button';
    modalShareBtn.className = 'modal-share-btn';
    modalShareBtn.innerHTML = `<span aria-hidden="true">🔗</span> ${escapeHTML(t('btn_share'))}`;
    modalShareBtn.onclick = () => handleShare(item);
    if (modalItemActions) modalItemActions.appendChild(modalShareBtn);

    const online = hasOnlineInstruction(item);
    const modelSlug = slugifyUk(item && item.t && item.t.uk);
    const hasScratch = typeof WEDO_PROGRAMS !== 'undefined' && Boolean(WEDO_PROGRAMS[modelSlug]);
    const modelPageUrl = online ? getModelPageUrl(item) : '';

    // Prominent Scratch CTA next to PDF when a Scratch program exists; compact details link otherwise
    if (modalScratchBtn) {
      const showScratchCta = online && hasScratch;
      modalScratchBtn.classList.toggle('hidden', !showScratchCta);
      if (showScratchCta) {
        modalScratchBtn.href = modelPageUrl;
        const scratchLabel = modalScratchBtn.querySelector('.modal-scratch-label');
        if (scratchLabel) scratchLabel.textContent = t('btn_model_page');
      } else {
        modalScratchBtn.removeAttribute('href');
      }
    }
    if (modalItemActions && online && !hasScratch) {
      const modalPageLink = document.createElement('a');
      modalPageLink.className = 'modal-share-btn modal-details-link';
      modalPageLink.href = modelPageUrl;
      modalPageLink.target = '_self';
      modalPageLink.innerHTML = `<span aria-hidden="true">📋</span> ${escapeHTML(t('btn_model_page_plain'))} <span aria-hidden="true">↗</span>`;
      modalItemActions.appendChild(modalPageLink);
    }

    if (online) {
      modalOpenBtn.href = item.p;
      modalOpenBtn.onclick = () => {
        if (LegoStore.startBuild) {
          LegoStore.startBuild(item.p);
          openBuildTimerModal(item);
        }
      };
    } else {
      modalOpenBtn.removeAttribute('href');
      modalOpenBtn.onclick = null;
    }
    modalOpenBtn.classList.toggle('hidden', !online);
    if (modalCtaGroup) modalCtaGroup.classList.toggle('hidden', !online);
    if (modalUnavailable) modalUnavailable.classList.toggle('hidden', online);

    // Built toggle in modal
    const modalBuiltInput = $('modalBuilt');
    modalBuiltInput.checked = LegoStore.isBuilt(item.p);
    modalBuiltInput.onclick = (e) => {
      handleToggleBuilt(item.p, e);
    };

    // Rating in modal
    const stars = document.querySelectorAll('#modalRating .star');
    const currentRating = LegoStore.getRating(item.p);
    
    function renderStars(val) {
      stars.forEach(s => {
        s.classList.toggle('active', parseInt(s.dataset.value) <= val);
      });
    }
    renderStars(currentRating);

    stars.forEach(star => {
      star.onclick = () => {
        const val = parseInt(star.dataset.value);
        handleSetRating(item.p, val);
        renderStars(val);
      };
    });

    if (!modalOverlay.classList.contains('active')) {
      lastFocusedBeforeModal = document.activeElement;
    }
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    // Focus trap: focus the close button when modal opens
    setTimeout(() => modalClose.focus(), 100);
  }

  let lastFocusedBeforeModal = null;
  let lastFocusedBeforeAbout = null;
  let lastFocusedBeforeRoulette = null;
  let lastFocusedBeforeTimer = null;

  function restoreFocus(el) {
    if (el && el.isConnected && typeof el.focus === 'function') {
      try { el.focus(); } catch (_) { /* ignore */ }
    }
  }

  function trapModalTab(root, e) {
    if (e.key !== 'Tab' || !root) return;
    const focusable = Array.from(root.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'))
      .filter(el => !el.disabled && el.offsetParent !== null);
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey) {
      if (document.activeElement === first || !root.contains(document.activeElement)) { e.preventDefault(); last.focus(); }
    } else {
      if (document.activeElement === last || !root.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
    }
  }

  function closeModal() {
    const wasOpen = modalOverlay.classList.contains('active');
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
    if (wasOpen) {
      const prev = lastFocusedBeforeModal;
      lastFocusedBeforeModal = null;
      restoreFocus(prev);
    }
  }

  // Focus traps for modals
  const modal = $('modal');
  modal.addEventListener('keydown', e => trapModalTab(modal, e));
  if (rouletteModal) rouletteModal.addEventListener('keydown', e => trapModalTab(rouletteModal, e));
  if (buildTimerOverlay) buildTimerOverlay.addEventListener('keydown', e => trapModalTab(buildTimerOverlay, e));

  modalClose.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', e => {
    if (e.target === modalOverlay) closeModal();
  });

  // --- About Modal (#about) Logic ---
  function openAboutModal() {
    if (!aboutOverlay) return;
    if (!aboutOverlay.classList.contains('active')) {
      lastFocusedBeforeAbout = document.activeElement;
    }
    closeModal();
    closeRoulette();
    aboutOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    if (window.location.hash !== '#about') {
      try {
        history.pushState(null, '', '#about');
      } catch (err) {
        window.location.hash = 'about';
      }
    }
    if (aboutClose) setTimeout(() => aboutClose.focus(), 100);
  }

  function closeAboutModal() {
    if (!aboutOverlay) return;
    const wasOpen = aboutOverlay.classList.contains('active');
    aboutOverlay.classList.remove('active');
    if (!modalOverlay.classList.contains('active') && !rouletteOverlay.classList.contains('active')) {
      document.body.style.overflow = '';
    }
    if (wasOpen) {
      const prev = lastFocusedBeforeAbout;
      lastFocusedBeforeAbout = null;
      restoreFocus(prev);
    }
    if (window.location.hash === '#about') {
      try {
        history.replaceState(null, '', window.location.pathname + window.location.search);
      } catch (err) {
        window.location.hash = '';
      }
    }
  }

  if (aboutBtn) {
    aboutBtn.addEventListener('click', e => {
      e.preventDefault();
      openAboutModal();
    });
  }

  if (footerAboutLink) {
    footerAboutLink.addEventListener('click', e => {
      e.preventDefault();
      openAboutModal();
    });
  }

  if (aboutClose) {
    aboutClose.addEventListener('click', closeAboutModal);
  }

  if (aboutOverlay) {
    aboutOverlay.addEventListener('click', e => {
      if (e.target === aboutOverlay) closeAboutModal();
    });
  }

  if (aboutModal) {
    aboutModal.addEventListener('keydown', e => trapModalTab(aboutModal, e));
  }

  // Hash route listener for direct link (#about)
  window.addEventListener('hashchange', () => {
    if (window.location.hash === '#about') {
      openAboutModal();
    } else if (aboutOverlay && aboutOverlay.classList.contains('active')) {
      closeAboutModal();
    }
  });

  if (window.location.hash === '#about') {
    setTimeout(openAboutModal, 150);
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (buildTimerOverlay && buildTimerOverlay.classList.contains('active')) {
        minimizeBuildTimer();
        return;
      }
      closeModal();
      closeRoulette();
      closeAboutModal();
    }
  });

  function hasActiveNonQueryFilters() {
    return activeFilters.tags.length > 0 || activeFilters.scratch || activeFilters.unbuilt ||
      activeFilters.rated || Boolean(activeFilters.sensor) || Boolean(activeFilters.mech) ||
      Boolean(activeFilters.diff);
  }

  // Search
  // Search with Debounce
  searchInput.addEventListener('input', debounce(e => {
    query = e.target.value.toLowerCase().trim();
    if (query) {
      if (activeCat === 'home') {
        homeView.classList.add('hidden');
        gridView.classList.remove('hidden');
        if (titleEl) titleEl.textContent = '🎯 ' + t('view_all');
      }
      clearBtn.classList.remove('hidden');
      renderGrid();
      if (window.innerWidth <= 768 && window.scrollY > 180) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else {
      clearBtn.classList.add('hidden');
      if (isSpecificCat(activeCat) && activeFilters.tags.includes(activeCat)) {
        activeFilters.tags = activeFilters.tags.filter(tag => tag !== activeCat);
      }
      if (activeCat === 'home' && !hasActiveNonQueryFilters()) {
        homeView.classList.remove('hidden');
        gridView.classList.add('hidden');
        renderHome();
        syncFiltersToURL();
      } else {
        if (activeCat === 'home') switchView('all', t('view_all'), '🎯', { skipScroll: true });
        else renderGrid();
      }
    }
  }, 300));
  clearBtn.addEventListener('click', () => {
    query = ''; searchInput.value = ''; clearBtn.classList.add('hidden');
    if (isSpecificCat(activeCat) && activeFilters.tags.includes(activeCat)) {
      activeFilters.tags = activeFilters.tags.filter(tag => tag !== activeCat);
    }
    if (activeCat === 'home' && !hasActiveNonQueryFilters()) {
      homeView.classList.remove('hidden');
      gridView.classList.add('hidden');
      renderHome();
      syncFiltersToURL();
    } else {
      if (activeCat === 'home') switchView('all', t('view_all'), '🎯', { skipScroll: true });
      else renderGrid();
    }
  });

  // View toggle
  const btnBig = $('btnBig');
  btnGrid.addEventListener('click', () => {
    btnGrid.classList.add('active');
    btnBig.classList.remove('active');
    grid.classList.remove('big-tiles');
  });
  if (btnBig) {
    btnBig.addEventListener('click', () => {
      btnBig.classList.add('active');
      btnGrid.classList.remove('active');
      grid.classList.add('big-tiles');
    });
  }

  // Scroll top
  const handleScroll = () => {
    const scrolled = activeCat === 'home' ? window.scrollY : contentEl.scrollTop;
    scrollBtn.classList.toggle('hidden', scrolled < 400);
  };
  contentEl.addEventListener('scroll', handleScroll);
  window.addEventListener('scroll', handleScroll);
  scrollBtn.addEventListener('click', () => {
    contentEl.scrollTo({ top: 0, behavior: 'smooth' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Logo click = reset to home
  $('logoHome').addEventListener('click', () => {
    switchView('home', t('sidebar_home'), '🏠');
  });

  // === BUILD TIMER LOGIC ===
  let buildTimerInterval = null;

  function formatBuildTime(totalSec) {
    const s = Math.max(0, Math.floor(totalSec));
    const hrs = Math.floor(s / 3600);
    const mins = Math.floor((s % 3600) / 60);
    const secs = s % 60;
    const mm = String(mins).padStart(2, '0');
    const ss = String(secs).padStart(2, '0');
    return hrs > 0 ? `${hrs}:${mm}:${ss}` : `${mm}:${ss}`;
  }

  function updateBuildTimerTick() {
    const active = LegoStore.getActiveBuild ? LegoStore.getActiveBuild() : null;
    if (!active) return;
    const elapsed = Math.max(0, Math.floor((Date.now() - active.startedAt) / 1000));
    const formatted = formatBuildTime(elapsed);
    if (buildTimerClock) buildTimerClock.textContent = formatted;
    if (buildFloatingClock) buildFloatingClock.textContent = formatted;
  }

  function startBuildTimerInterval() {
    if (buildTimerInterval) clearInterval(buildTimerInterval);
    updateBuildTimerTick();
    buildTimerInterval = setInterval(updateBuildTimerTick, 1000);
  }

  function stopBuildTimerInterval() {
    if (buildTimerInterval) {
      clearInterval(buildTimerInterval);
      buildTimerInterval = null;
    }
  }

  function openBuildTimerModal(item) {
    if (!buildTimerOverlay) return;
    if (!buildTimerOverlay.classList.contains('active')) {
      lastFocusedBeforeTimer = document.activeElement;
    }
    closeModal();
    const titleText = getLocalized(item.t);
    if (buildTimerModel) buildTimerModel.textContent = titleText;
    if (buildFloatingTitle) buildFloatingTitle.textContent = titleText;
    if (buildFloatingBar) buildFloatingBar.classList.add('hidden');
    buildTimerOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    startBuildTimerInterval();
    if (buildTimerDoneBtn) setTimeout(() => buildTimerDoneBtn.focus(), 100);
  }

  function minimizeBuildTimer() {
    if (!buildTimerOverlay) return;
    const wasOpen = buildTimerOverlay.classList.contains('active');
    buildTimerOverlay.classList.remove('active');
    document.body.style.overflow = '';
    if (wasOpen) {
      const prev = lastFocusedBeforeTimer;
      lastFocusedBeforeTimer = null;
      restoreFocus(prev);
    }
    const active = LegoStore.getActiveBuild ? LegoStore.getActiveBuild() : null;
    if (active && buildFloatingBar) {
      const item = LEGO_DATA.find(x => x.p === active.id);
      if (item && buildFloatingTitle) buildFloatingTitle.textContent = getLocalized(item.t);
      buildFloatingBar.classList.remove('hidden');
      startBuildTimerInterval();
    }
  }

  function finishActiveBuild() {
    const active = LegoStore.getActiveBuild ? LegoStore.getActiveBuild() : null;
    if (!active) return;
    const elapsedSec = LegoStore.finishBuild(active.id);
    stopBuildTimerInterval();
    if (buildTimerOverlay) buildTimerOverlay.classList.remove('active');
    if (buildFloatingBar) buildFloatingBar.classList.add('hidden');
    document.body.style.overflow = '';

    if (!LegoStore.isBuilt(active.id)) {
      LegoStore.toggleBuilt(active.id, LEGO_DATA);
      if (LegoStore.getBuiltItems().length === 1 && window.WeDyBot && window.WeDyBot.notifyReaction) {
        window.WeDyBot.notifyReaction('first-build');
      }
    }
    updateGlobalUI();
    updateCardUI(active.id);
    if (currentSpotlightItem && currentSpotlightItem.p === active.id) renderWedySpotlight(active.id);
    if (activeCat === 'built') renderGrid();
    triggerLegoConfetti();

    const toast = document.createElement('div');
    toast.className = 'update-toast';
    toast.innerHTML = `<div class="toast-content"><img src="icons/wedy-celebrate.webp" alt="" aria-hidden="true" class="toast-wedy-img"><span>${escapeHTML(t('build_timer_congrats').replace('{time}', formatBuildTime(elapsedSec)))}</span></div>`;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 4000);
  }

  function cancelActiveBuild() {
    stopBuildTimerInterval();
    if (LegoStore.cancelBuild) LegoStore.cancelBuild();
    if (buildTimerOverlay) buildTimerOverlay.classList.remove('active');
    if (buildFloatingBar) buildFloatingBar.classList.add('hidden');
    document.body.style.overflow = '';
  }

  if (buildTimerDoneBtn) buildTimerDoneBtn.addEventListener('click', finishActiveBuild);
  if (buildFloatingDone) buildFloatingDone.addEventListener('click', finishActiveBuild);
  if (buildTimerKeepBtn) buildTimerKeepBtn.addEventListener('click', minimizeBuildTimer);
  if (buildTimerCancelBtn) buildTimerCancelBtn.addEventListener('click', cancelActiveBuild);
  if (buildTimerReopenBtn) {
    buildTimerReopenBtn.addEventListener('click', () => {
      const active = LegoStore.getActiveBuild ? LegoStore.getActiveBuild() : null;
      if (active && /^https?:\/\//i.test(active.id)) {
        window.open(active.id, '_blank', 'noopener,noreferrer');
      }
    });
  }
  if (buildFloatingExpand) {
    buildFloatingExpand.addEventListener('click', () => {
      const active = LegoStore.getActiveBuild ? LegoStore.getActiveBuild() : null;
      if (!active) return;
      const item = LEGO_DATA.find(x => x.p === active.id);
      if (item) openBuildTimerModal(item);
    });
  }

  // Init
  LegoStore.healData(LEGO_DATA);
  updateUI();
  initDragScroll();
  if (LegoStore.getActiveBuild) {
    const pendingBuild = LegoStore.getActiveBuild();
    if (pendingBuild) {
      const pendingItem = LEGO_DATA.find(x => x.p === pendingBuild.id);
      if (pendingItem && buildFloatingBar) {
        if (buildFloatingTitle) buildFloatingTitle.textContent = getLocalized(pendingItem.t);
        buildFloatingBar.classList.remove('hidden');
        startBuildTimerInterval();
      } else {
        LegoStore.cancelBuild();
      }
    }
  }

  // === ROULETTE LOGIC ===
  let rouletteCategory = null;
  let rouletteScope = 'all';
  let rouletteUseFiltered = false;

  function updateRouletteSoundBtn() {
    if (!rouletteSoundBtn || !window.LegoRoulette) return;
    const on = LegoRoulette.isSoundEnabled();
    rouletteSoundBtn.textContent = on ? '🔊' : '🔇';
    rouletteSoundBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    rouletteSoundBtn.classList.toggle('is-on', on);
    const label = t(on ? 'roulette_sound_off' : 'roulette_sound_on');
    rouletteSoundBtn.setAttribute('aria-label', label);
    rouletteSoundBtn.title = label;
  }

  if (rouletteSoundBtn) {
    rouletteSoundBtn.addEventListener('click', () => {
      if (!window.LegoRoulette) return;
      LegoRoulette.setSoundEnabled(!LegoRoulette.isSoundEnabled());
      updateRouletteSoundBtn();
    });
    updateRouletteSoundBtn();
  }

  function getRoulettePool() {
    if (rouletteScope !== 'cat' || !rouletteCategory) return LEGO_DATA;
    let pool;
    if (rouletteUseFiltered) {
      pool = getFiltered();
    } else if (rouletteCategory === 'favorites') {
      pool = LEGO_DATA.filter(x => LegoStore.isFavorite(x.p));
    } else {
      pool = LEGO_DATA.filter(x => x.ac && x.ac.includes(rouletteCategory));
    }
    return pool.length > 0 ? pool : LEGO_DATA;
  }

  function syncRouletteScopeUI() {
    if (!rouletteScopeToggle) return;
    rouletteScopeToggle.classList.toggle('hidden', !rouletteCategory);
    if (rouletteScopeCat) rouletteScopeCat.classList.toggle('active', rouletteScope === 'cat');
    if (rouletteScopeAll) rouletteScopeAll.classList.toggle('active', rouletteScope === 'all');
  }

  function runRouletteSpin() {
    if (rouletteOverlay && !rouletteOverlay.classList.contains('active')) {
      lastFocusedBeforeRoulette = document.activeElement;
    }
    document.body.style.overflow = 'hidden';
    if (window.LegoRoulette && window.LegoRoulette.unlockAudio) {
      window.LegoRoulette.unlockAudio();
    }
    const rouletteMascotImg = $('rouletteMascotImg');
    if (rouletteMascotImg) {
      rouletteMascotImg.src = 'icons/wedy-roulette.webp';
      rouletteMascotImg.classList.remove('wedy-pop');
    }
    updateRouletteSoundBtn();
    syncRouletteScopeUI();
    const pool = getRoulettePool();
    LegoRoulette.start({
      overlay: rouletteOverlay,
      modal: rouletteModal,
      strip: rouletteStrip,
      windowEl: rouletteWindow,
      pointerEl: roulettePointer,
      statusEl: rouletteStatus,
      resultEl: rouletteResult,
      actionBtn: rouletteActionBtn,
      rerollBtn: rouletteRerollBtn,
      data: pool,
      t: t,
      getCategoryLabel: (cat) => {
        if (!cat) return '';
        const emoji = CATEGORY_EMOJI[cat] ? CATEGORY_EMOJI[cat] + ' ' : '';
        return emoji + getLocalizedCat(cat);
      },
      onWin: (item) => {
        rouletteWinningItem = item;
        if (rouletteMascotImg) {
          rouletteMascotImg.src = 'icons/wedy-celebrate.webp';
          rouletteMascotImg.classList.remove('wedy-pop');
          void rouletteMascotImg.offsetWidth;
          rouletteMascotImg.classList.add('wedy-pop');
        }
        if (rouletteWindow) {
          const r = rouletteWindow.getBoundingClientRect();
          triggerLegoConfetti(r.left + r.width / 2, r.top + r.height / 2);
          setTimeout(() => triggerLegoConfetti(r.left + r.width / 2, r.top + 30), 220);
        } else {
          triggerLegoConfetti();
        }
      }
    });
  }

  function startRoulette(scopeCat, opts) {
    const useFiltered = Boolean(opts && opts.useFiltered);
    if (typeof scopeCat === 'string' && scopeCat) {
      rouletteCategory = scopeCat;
      rouletteScope = 'cat';
      rouletteUseFiltered = useFiltered;
    } else {
      rouletteCategory = null;
      rouletteScope = 'all';
      rouletteUseFiltered = false;
    }
    runRouletteSpin();
  }

  if (btnRandom) {
    btnRandom.addEventListener('click', () => startRoulette(null));
  }

  if (btnCatRandom) {
    btnCatRandom.addEventListener('click', () => startRoulette(activeCat, { useFiltered: true }));
  }

  if (rouletteScopeCat) {
    rouletteScopeCat.addEventListener('click', () => {
      if (rouletteScope === 'cat') return;
      rouletteScope = 'cat';
      runRouletteSpin();
    });
  }

  if (rouletteScopeAll) {
    rouletteScopeAll.addEventListener('click', () => {
      if (rouletteScope === 'all') return;
      rouletteScope = 'all';
      runRouletteSpin();
    });
  }

  if (rouletteRerollBtn) {
    rouletteRerollBtn.addEventListener('click', runRouletteSpin);
  }

  function closeRoulette() {
    const wasOpen = rouletteOverlay.classList.contains('active');
    rouletteOverlay.classList.remove('active');
    if (rouletteModal) {
      rouletteModal.classList.remove('is-spinning', 'is-won');
    }
    if (window.LegoRoulette && window.LegoRoulette.cancel) {
      window.LegoRoulette.cancel();
    }
    if (!modalOverlay.classList.contains('active') && !(aboutOverlay && aboutOverlay.classList.contains('active'))) {
      document.body.style.overflow = '';
    }
    if (wasOpen) {
      const prev = lastFocusedBeforeRoulette;
      lastFocusedBeforeRoulette = null;
      restoreFocus(prev);
    }
  }

  if (rouletteClose) {
    rouletteClose.addEventListener('click', closeRoulette);
  }

  rouletteOverlay.addEventListener('click', (e) => {
    if (e.target === rouletteOverlay) closeRoulette();
  });

  if (rouletteActionBtn) {
    rouletteActionBtn.addEventListener('click', () => {
      closeRoulette();
      if (rouletteWinningItem) openModal(rouletteWinningItem);
    });
  }

  // --- Empty State Chips & Reset Logic ---
  document.querySelectorAll('.empty-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const searchVal = chip.getAttribute('data-search');
      if (searchVal && searchInput) {
        resetAllFilters();
        query = searchVal.toLowerCase().trim();
        searchInput.value = searchVal;
        if (clearBtn) clearBtn.classList.remove('hidden');
        switchView('all', t('view_all'), '🎯', { preserveQuery: true });
      }
    });
  });

  // --- WeDy Mascot Interactivity ---
  const heroMascot = $('heroMascot');
  const mascotBubble = $('mascotBubble');
  const mascotQuotes = {
    uk: [
      "Готовий будувати? Тисни сюди! 🚀",
      "Спробуй Колесо Інструкцій! 🎡",
      "Зубчаста передача — це суперсила! ⚙️",
      "Ти майстерний інженер! 🌟",
      "Пам'ятай про фіксацію балок! 📐",
      "Я вірю в твого нового робота! 🤖",
      "LEGO WeDo 2.0 — найкращий набір! 🧱"
    ],
    en: [
      "Ready to build? Tap here! 🚀",
      "Try the Model Wheel! 🎡",
      "Gears are a true superpower! ⚙️",
      "You are a master builder! 🌟",
      "Don't forget to lock the beams! 📐",
      "I believe in your new robot! 🤖"
    ],
    ru: [
      "Готов строить? Жми сюда! 🚀",
      "Попробуй Колесо Инструкций! 🎡",
      "Зубчатая передача — суперсила! ⚙️",
      "Ты классный инженер! 🌟",
      "Помни про фиксацию балок! 📐"
    ],
    pl: [
      "Gotowy do budowania? Kliknij tutaj! 🚀",
      "Wypróbuj Koło Instrukcji! 🎡",
      "Przekładnia zębata to supermoc! ⚙️",
      "Jesteś mistrzem inżynierii! 🌟"
    ],
    ko: [
      "조립할 준비 됐나요? 여기를 눌러보세요! 🚀",
      "모델 룰렛을 돌려보세요! 🎡",
      "기어 장치는 진짜 슈퍼파워예요! ⚙️",
      "당신은 최고의 마스터 빌더예요! 🌟",
      "빔 고정을 잊지 마세요! 📐",
      "새 로봇도 멋지게 만들 수 있을 거예요! 🤖"
    ]
  };

  let mascotQuoteIdx = 0;
  let mascotPoseTimer = null;
  if (heroMascot) {
    heroMascot.addEventListener('click', () => {
      const rect = heroMascot.getBoundingClientRect();
      if (typeof triggerLegoConfetti === 'function') {
        triggerLegoConfetti(rect.left + rect.width / 2, rect.top + 30);
      }

      const mascotImgEl = $('mascotImg');
      if (mascotImgEl) {
        mascotImgEl.src = 'icons/wedy-celebrate.webp';
        mascotImgEl.classList.remove('mascot-jump');
        void mascotImgEl.offsetWidth;
        mascotImgEl.classList.add('mascot-jump');
        if (mascotPoseTimer) clearTimeout(mascotPoseTimer);
        mascotPoseTimer = setTimeout(() => {
          mascotImgEl.src = 'icons/wedy-wave.webp';
        }, 1600);
      }

      if (mascotBubble) {
        const lang = LegoStore.getLang();
        const quotes = mascotQuotes[lang] || mascotQuotes.uk;
        mascotQuoteIdx = (mascotQuoteIdx + 1) % quotes.length;
        mascotBubble.textContent = quotes[mascotQuoteIdx];
        mascotBubble.style.display = 'block';
        mascotBubble.style.transform = 'scale(1.15)';
        setTimeout(() => {
          mascotBubble.style.transform = 'scale(1)';
        }, 300);
      }
    });
  }

  const btnAskWedy = $('btnAskWedy');
  if (btnAskWedy && window.WeDyBot) {
    btnAskWedy.addEventListener('click', () => window.WeDyBot.open());
  }
  if (window.WeDyBot) {
    window.WeDyBot.init({
      openModal,
      startRoulette,
      triggerConfetti: triggerLegoConfetti,
      switchView,
      getLocalized,
      getLocalizedCat,
      t,
      runSearch: (q) => {
        if (!searchInput) return;
        query = q.toLowerCase().trim();
        searchInput.value = q;
        if (clearBtn) clearBtn.classList.remove('hidden');
        if (activeCat === 'home') {
          homeView.classList.add('hidden');
          gridView.classList.remove('hidden');
          if (titleEl) titleEl.textContent = '🎯 ' + t('view_all');
        }
        renderGrid();
      }
    });
  }

  // --- Share Logic with Clean Model Page URL ---
  async function handleShare(item) {
    const shareData = {
      title: getLocalized(item.t),
      text: `${getLocalized(item.t)} — ${t('app_subtitle')}`,
      url: hasOnlineInstruction(item) ? getModelPageUrl(item) : (window.location.origin + window.location.pathname)
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.log('Share failed:', err);
      }
    } else {
      // Fallback: Copy to clipboard (modern API)
      try {
        await navigator.clipboard.writeText(shareData.url);
      } catch (e) {
        // Legacy fallback for older browsers
        const ta = document.createElement('textarea');
        ta.value = shareData.url;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      // Show localized toast instead of alert()
      const toast = document.createElement('div');
      toast.className = 'update-toast';
      toast.innerHTML = `<div class="toast-content"><span>📋 ${t('link_copied')}</span></div>`;
      document.body.appendChild(toast);
      setTimeout(() => toast.remove(), 3000);
    }
  }

  // Restore filters & category from URL params
  function readFiltersFromURL(opts) {
    const allowHomeReset = Boolean(opts && opts.allowHomeReset);
    const params = new URLSearchParams(window.location.search);
    const validSensors = ['motion', 'tilt', 'motor', 'none'];
    const validMechs = ['wheels', 'walking', 'gears', 'wings'];
    const validDiffs = ['1', '2', '3'];

    const catParam = (params.get('cat') || '').trim();
    const tagsParam = (params.get('tags') || '').trim();
    const modeParam = (params.get('mode') || '').trim().toLowerCase();
    const sensorParam = (params.get('sensor') || '').trim();
    const mechParam = (params.get('mech') || '').trim();
    const diffParam = (params.get('diff') || '').trim();
    const qParam = (params.get('q') || '').trim();

    const parsedTags = [];
    if (tagsParam) {
      tagsParam.split(',').forEach(raw => {
        const s = raw.trim().toLowerCase();
        const resolved = slugToCat[s];
        if (resolved && !parsedTags.includes(resolved)) parsedTags.push(resolved);
      });
    }

    const hasScratch = params.get('scratch') === '1';
    const hasUnbuilt = params.get('unbuilt') === '1';
    const hasRated = params.get('rated') === '1';
    const hasInCat = params.get('incat') === '1';
    const validSensor = validSensors.includes(sensorParam) ? sensorParam : '';
    const validMech = validMechs.includes(mechParam) ? mechParam : '';
    const validDiff = validDiffs.includes(diffParam) ? diffParam : '';

    let targetCat = '';
    if (catParam === 'all' || catParam === 'favorites' || catParam === 'built') {
      targetCat = catParam;
    } else if (catParam && slugToCat[catParam.toLowerCase()]) {
      targetCat = slugToCat[catParam.toLowerCase()];
    }

    const anyState = Boolean(targetCat) || parsedTags.length > 0 || hasScratch || hasUnbuilt || hasRated || Boolean(validSensor) || Boolean(validMech) || Boolean(validDiff) || Boolean(qParam);
    if (!anyState) {
      if (allowHomeReset && (activeCat !== 'home' || query || hasActiveNonQueryFilters())) {
        isBootstrappingUrl = true;
        resetAllFilters();
        switchView('home', t('sidebar_home'), '🏠', { skipScroll: true });
        isBootstrappingUrl = false;
      }
      return;
    }

    isBootstrappingUrl = true;
    activeFilters.tags = parsedTags;
    activeFilters.tagMode = modeParam === 'or' ? 'or' : 'and';
    activeFilters.scratch = hasScratch;
    activeFilters.unbuilt = hasUnbuilt;
    activeFilters.rated = hasRated;
    activeFilters.inCat = hasInCat;
    activeFilters.sensor = validSensor;
    activeFilters.mech = validMech;
    activeFilters.diff = validDiff;
    if (qParam) {
      query = qParam.toLowerCase();
      if (searchInput) searchInput.value = qParam;
      if (clearBtn) clearBtn.classList.remove('hidden');
    } else {
      query = '';
      if (searchInput) searchInput.value = '';
      if (clearBtn) clearBtn.classList.add('hidden');
    }

    const finalCat = targetCat || 'all';
    const emoji = finalCat === 'all' ? '🎯' : (finalCat === 'favorites' ? '❤️' : (finalCat === 'built' ? '✅' : getTagEmoji(finalCat)));
    switchView(finalCat, finalCat, emoji, { preserveQuery: true, skipScroll: true });
    isBootstrappingUrl = false;
  }
  readFiltersFromURL();
  window.addEventListener('popstate', () => readFiltersFromURL({ allowHomeReset: true }));

  // Deep Link Auto-Open
  // Older share links were encoded twice, so decode once more when possible (a stray '%' would throw)
  let targetModelParam = new URLSearchParams(window.location.search).get('model');
  if (targetModelParam) {
    try { targetModelParam = decodeURIComponent(targetModelParam); } catch { /* already plain */ }
    const found = LEGO_DATA.find(x => x.p === targetModelParam || x.p.includes(targetModelParam));
    if (found) {
      setTimeout(() => openModal(found), 250);
      if (window.history && window.history.replaceState) {
        const cleanUrl = new URL(window.location.href);
        cleanUrl.searchParams.delete('model');
        const next = cleanUrl.pathname + (cleanUrl.searchParams.toString() ? '?' + cleanUrl.searchParams.toString() : '') + cleanUrl.hash;
        try { window.history.replaceState(null, '', next); } catch (_) { /* ignore */ }
      }
    }
  }
});

// Horizontal scroll helper for buttons
function sideScroll(elementId, direction) {
  const container = document.getElementById(elementId);
  const scrollAmount = direction === 'left' ? -400 : 400;
  container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
}

// Drag-to-scroll implementation
const initDragScroll = () => {
  const containers = document.querySelectorAll('.horizontal-scroll, .genre-row');
  
  containers.forEach(slider => {
    let isDown = false;
    let startX;
    let scrollLeft;
    let moved = false;

    slider.addEventListener('mousedown', (e) => {
      isDown = true;
      slider.classList.add('grabbing');
      startX = e.pageX - slider.offsetLeft;
      scrollLeft = slider.scrollLeft;
      moved = false;
    });

    slider.addEventListener('mouseleave', () => {
      isDown = false;
      slider.classList.remove('grabbing');
    });

    slider.addEventListener('mouseup', (e) => {
      isDown = false;
      slider.classList.remove('grabbing');
      // If we moved, prevent the next click event
      if (moved) {
        const preventClick = (e) => {
          e.stopImmediatePropagation();
          e.preventDefault();
          slider.removeEventListener('click', preventClick, true);
        };
        slider.addEventListener('click', preventClick, true);
      }
    });

    slider.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - slider.offsetLeft;
      const walk = (x - startX) * 2; // scroll-fast factor
      if (Math.abs(walk) > 5) moved = true;
      slider.scrollLeft = scrollLeft - walk;
    });
  });
};

// Call drag scroll init after rendering
// Updated in app.js: initDragScroll() should be called after renderHome()

