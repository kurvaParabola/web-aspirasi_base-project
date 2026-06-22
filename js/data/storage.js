// ══════════════════════════════════════════════
//  LOCALSTORAGE MANAGEMENT
// ══════════════════════════════════════════════

function loadAspirasi() {
    try {
        const raw = localStorage.getItem(LS_KEY);
        if (raw) return JSON.parse(raw);
    } catch (e) {
        console.warn('LS read error', e);
    }
    localStorage.setItem(LS_KEY, JSON.stringify(DEFAULT_DATA));
    return JSON.parse(JSON.stringify(DEFAULT_DATA));
}

function saveAspirasi() {
    try {
        localStorage.setItem(LS_KEY, JSON.stringify(aspirasi));
    } catch (e) {
        console.warn('LS write error', e);
    }
}

let aspirasi = loadAspirasi();
let currentFilter = 'semua';
