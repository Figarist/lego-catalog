/**
 * Store.js - handles data persistence and state management
 */
window.LegoStore = (function() {
    function storageGet(key) {
        try { return localStorage.getItem(key); } catch (_) { return null; }
    }
    function storageSet(key, value) {
        try { localStorage.setItem(key, value); } catch (_) { /* ignore private mode / quota */ }
    }
    function storageRemove(key) {
        try { localStorage.removeItem(key); } catch (_) { /* ignore */ }
    }

    // Safe JSON.parse — prevents site crash if localStorage data is corrupted
    function safeGet(key, fallback) {
        try {
            const raw = storageGet(key);
            if (raw === null) return fallback;
            const parsed = JSON.parse(raw);
            if (parsed === null) return fallback;
            // Validate expected shape (distinguish arrays from plain objects)
            if (fallback !== null) {
                if (Array.isArray(fallback)) {
                    if (!Array.isArray(parsed)) return fallback;
                } else if (typeof fallback === 'object') {
                    if (Array.isArray(parsed) || typeof parsed !== 'object') return fallback;
                } else if (typeof parsed !== typeof fallback) {
                    return fallback;
                }
            }
            return parsed;
        } catch (e) {
            console.warn('[LegoStore] Corrupted localStorage key "' + key + '", resetting.');
            storageRemove(key);
            return fallback;
        }
    }

    let favorites = safeGet('lego_favs', []);
    let builtItems = safeGet('lego_built', []);
    let ratings = safeGet('lego_ratings', {});
    let unlockedAchievements = safeGet('lego_achievements', []);
    let recentItems = safeGet('lego_recent', []);
    let buildTimes = safeGet('lego_build_times', {});
    let activeBuild = safeGet('lego_active_build', null);

    // Theme persistence ('dark' | 'light')
    let currentTheme = 'dark';
    const savedTheme = storageGet('lego_theme');
    if (savedTheme === 'light' || savedTheme === 'dark') currentTheme = savedTheme;
    if (currentTheme === 'light') {
        document.documentElement.setAttribute('data-theme', 'light');
    } else {
        document.documentElement.removeAttribute('data-theme');
    }
    // SEO Language overriding via URL parameter (cleaned immediately via replaceState to avoid duplicate URLs)
    const urlParams = new URLSearchParams(window.location.search);
    const urlLang = urlParams.get('lang');
    const supportedLangs = ['uk', 'en', 'ru', 'pl', 'ko'];

    let currentLang = storageGet('app_lang');
    let refLang = null;
    try {
        if (document.referrer) {
            const refPath = new URL(document.referrer).pathname;
            const m = refPath.match(/\/lego-catalog\/(?:(en|ru|pl|ko)\/(?:c\/)?|c\/)/);
            if (m) refLang = m[1] || 'uk';
        }
    } catch (e) { /* ignore invalid referrer */ }

    // If URL has a valid language, use it, save it, and strip ?lang= from the address bar
    if (urlLang && supportedLangs.includes(urlLang)) {
        currentLang = urlLang;
        storageSet('app_lang', currentLang);
        // On a catalog home page, send ?lang=xx to that locale's own static URL (/lego-catalog/xx/),
        // stripping any existing locale segment(s) so redirects are loop-proof.
        const home = window.location.pathname.match(/^((?:\/lego-catalog)?\/)((?:(?:en|ru|pl|ko)\/)*)(?:index\.html)?$/);
        if (home) {
            const existingSegments = home[2].split('/').filter(Boolean);
            const currentPathLang = existingSegments.length === 1 ? existingSegments[0] : (existingSegments.length === 0 ? 'uk' : null);
            const targetPath = home[1] + (urlLang === 'uk' ? '' : urlLang + '/');
            urlParams.delete('lang');
            const rest = urlParams.toString();
            const targetUrl = targetPath + (rest ? '?' + rest : '') + window.location.hash;
            if (currentPathLang !== urlLang && window.location.pathname !== targetPath) {
                window.location.replace(targetUrl);
            } else if (window.history && window.history.replaceState) {
                try { window.history.replaceState(null, '', targetUrl); } catch (e) { /* ignore */ }
            }
        } else if (window.history && window.history.replaceState) {
            urlParams.delete('lang');
            const qs = urlParams.toString();
            const cleanUrl = window.location.pathname + (qs ? '?' + qs : '') + window.location.hash;
            try { window.history.replaceState(null, '', cleanUrl); } catch (e) { /* ignore */ }
        }
    } else if (!currentLang && refLang && supportedLangs.includes(refLang)) {
        currentLang = refLang;
        storageSet('app_lang', currentLang);
    }
    // Auto-detection logic for first-time visitors (priority-ordered, bot-safe, non-persisted)
    else if (!currentLang) {
        const isBot = navigator.webdriver || /bot|crawl|spider|slurp|inspectiontool|googleother|adsbot|mediapartners|apis-google|google-read-aloud|feedfetcher|storebot|facebookexternalhit|lighthouse|pagespeed|headless|bingpreview|yandex|baidu|duckduckbot|applebot|semrush|ahrefs|gtmetrix|prerender/i.test(navigator.userAgent || '');
        if (isBot) {
            currentLang = 'uk';
        } else {
            const langs = (navigator.languages && navigator.languages.length)
                ? navigator.languages
                : [navigator.language || navigator.userLanguage || 'en'];
            currentLang = 'en';
            for (let i = 0; i < langs.length; i++) {
                const base = String(langs[i] || '').toLowerCase().split('-')[0];
                if (supportedLangs.includes(base)) {
                    currentLang = base;
                    break;
                }
            }
        }
    }


    function saveFavs() {
        storageSet('lego_favs', JSON.stringify(favorites));
    }

    function saveBuilt() {
        storageSet('lego_built', JSON.stringify(builtItems));
    }

    function saveRatings() {
        storageSet('lego_ratings', JSON.stringify(ratings));
    }

    function saveAchievements() {
        storageSet('lego_achievements', JSON.stringify(unlockedAchievements));
    }

    function saveRecent() {
        storageSet('lego_recent', JSON.stringify(recentItems));
    }

    function saveBuildTimes() {
        storageSet('lego_build_times', JSON.stringify(buildTimes));
    }

    function saveActiveBuild() {
        if (activeBuild) storageSet('lego_active_build', JSON.stringify(activeBuild));
        else storageRemove('lego_active_build');
    }

    function checkAchievements(allData) {
        if (!allData) return;
        let changed = false;
        const builtCount = builtItems.length;

        // Build lookup map once for O(1) access
        const itemMap = new Map();
        for (let i = 0; i < allData.length; i++) {
            itemMap.set(allData[i].p, allData[i]);
        }

        for (let i = 0; i < ACHIEVEMENTS_DATA.length; i++) {
            const achievement = ACHIEVEMENTS_DATA[i];
            if (unlockedAchievements.includes(achievement.id)) continue;

            let met = false;
            if (achievement.category) {
                let count = 0;
                for (let j = 0; j < builtItems.length; j++) {
                    const item = itemMap.get(builtItems[j]);
                    if (item && item.ac && item.ac.includes(achievement.category)) {
                        count++;
                    }
                }
                if (count >= achievement.count) met = true;
            } else {
                if (builtCount >= achievement.count) met = true;
            }

            if (met) {
                unlockedAchievements.push(achievement.id);
                changed = true;
                window.dispatchEvent(new CustomEvent('achievementUnlocked', { detail: { id: achievement.id } }));
            }
        }
        if (changed) saveAchievements();
    }

    const RANKS = [
        { id: 'novice', icon: '🌱', min: 0 },
        { id: 'mechanic', icon: '🔧', min: 3 },
        { id: 'engineer', icon: '⚙️', min: 10 },
        { id: 'robotics', icon: '🤖', min: 25 },
        { id: 'master', icon: '👑', min: 50 }
    ];

    function getRankInfo() {
        const count = builtItems.length;
        let idx = 0;
        for (let i = 0; i < RANKS.length; i++) {
            if (count >= RANKS[i].min) idx = i;
        }
        const current = RANKS[idx];
        const next = idx < RANKS.length - 1 ? RANKS[idx + 1] : null;
        const prevMin = current.min;
        const nextMin = next ? next.min : prevMin;
        const pct = next ? Math.min(100, Math.round(((count - prevMin) / (nextMin - prevMin)) * 100)) : 100;
        const remaining = next ? Math.max(0, nextMin - count) : 0;
        return { current, next, count, pct, remaining };
    }

    return {
        getFavorites: () => favorites,
        getBuiltItems: () => builtItems,
        getUnlockedAchievements: () => unlockedAchievements,
        getRatings: () => ratings,
        getRecent: () => recentItems,
        getActiveBuild: () => activeBuild,
        getBuildTime: (id) => buildTimes[id] || 0,
        getLang: () => currentLang,
        getTheme: () => currentTheme,
        getRankInfo: getRankInfo,

        addRecent: (id) => {
            if (!id) return;
            const idx = recentItems.indexOf(id);
            if (idx !== -1) recentItems.splice(idx, 1);
            recentItems.unshift(id);
            if (recentItems.length > 6) recentItems.length = 6;
            saveRecent();
        },

        startBuild: (id) => {
            if (!id) return null;
            if (!activeBuild || activeBuild.id !== id) {
                activeBuild = { id: id, startedAt: Date.now() };
                saveActiveBuild();
            }
            return activeBuild;
        },

        finishBuild: (id) => {
            let elapsedSec = 0;
            if (activeBuild && activeBuild.id === id && activeBuild.startedAt) {
                elapsedSec = Math.max(1, Math.round((Date.now() - activeBuild.startedAt) / 1000));
                buildTimes[id] = elapsedSec;
                saveBuildTimes();
            }
            activeBuild = null;
            saveActiveBuild();
            return elapsedSec;
        },

        cancelBuild: () => {
            activeBuild = null;
            saveActiveBuild();
        },

        setTheme: (theme) => {
            currentTheme = theme === 'light' ? 'light' : 'dark';
            try { localStorage.setItem('lego_theme', currentTheme); } catch (_) { /* ignore */ }
            if (currentTheme === 'light') {
                document.documentElement.setAttribute('data-theme', 'light');
            } else {
                document.documentElement.removeAttribute('data-theme');
            }
            return currentTheme;
        },

        setLang: (lang) => {
            currentLang = lang;
            storageSet('app_lang', lang);
        },

        toggleFavorite: (id) => {
            const idx = favorites.indexOf(id);
            const adding = idx === -1;
            if (adding) favorites.push(id);
            else favorites.splice(idx, 1);
            saveFavs();
            return adding;
        },

        toggleBuilt: (id, allData) => {
            const idx = builtItems.indexOf(id);
            const adding = idx === -1;
            if (adding) builtItems.push(id);
            else builtItems.splice(idx, 1);
            saveBuilt();
            if (adding) checkAchievements(allData);
            return adding;
        },

        setRating: (id, value) => {
            ratings[id] = value;
            saveRatings();
        },

        isFavorite: (id) => favorites.includes(id),
        isBuilt: (id) => builtItems.includes(id),
        getRating: (id) => ratings[id] || 0,
        
        getLocalized: (obj) => {
            if (!obj) return '';
            if (typeof obj === 'string') return obj;
            return obj[currentLang] || ((currentLang === 'pl' || currentLang === 'ko') ? (obj['en'] || obj['uk']) : (obj['uk'] || obj['en'])) || Object.values(obj)[0] || '';
        },

        // Data healing logic to match old IDs (paths) to new IDs (URLs)
        healData: (legoData) => {
            let changed = false;
            
            // Helper to get filename from path or URL
            const getSlug = (str) => {
                if (!str) return '';
                const parts = str.split('/');
                const file = parts[parts.length - 1];
                return file.split('.')[0].split('-')[0].toLowerCase(); // basic slug
            };

            // Build lookup structures once — O(n) instead of O(n*m)
            const knownPaths = new Set(legoData.map(item => item.p));
            const slugToItem = new Map();
            legoData.forEach(item => {
                const pSlug = getSlug(item.p);
                const iSlug = getSlug(item.i);
                if (pSlug && !slugToItem.has(pSlug)) slugToItem.set(pSlug, item);
                if (iSlug && !slugToItem.has(iSlug)) slugToItem.set(iSlug, item);
            });

            const healArray = (arr) => {
                for (let i = 0; i < arr.length; i++) {
                    const oldId = arr[i];
                    if (!knownPaths.has(oldId)) {
                        const oldSlug = getSlug(oldId);
                        const match = slugToItem.get(oldSlug);
                        if (match) {
                            arr[i] = match.p;
                            changed = true;
                        }
                    }
                }
                const seen = new Set();
                let writeIdx = 0;
                for (let i = 0; i < arr.length; i++) {
                    if (!seen.has(arr[i])) {
                        seen.add(arr[i]);
                        arr[writeIdx++] = arr[i];
                    } else {
                        changed = true;
                    }
                }
                arr.length = writeIdx;
            };

            healArray(favorites);
            healArray(builtItems);
            healArray(recentItems);

            // Heal ratings keys
            for (const oldId in ratings) {
                if (!knownPaths.has(oldId)) {
                    const oldSlug = getSlug(oldId);
                    const match = slugToItem.get(oldSlug);
                    if (match) {
                        if (!(match.p in ratings)) {
                            ratings[match.p] = ratings[oldId];
                        }
                        delete ratings[oldId];
                        changed = true;
                    }
                }
            }

            if (changed) {
                saveFavs();
                saveBuilt();
                saveRecent();
                saveRatings();
            }
            return changed;
        }
    };
})();
