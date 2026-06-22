// ══════════════════════════════════════════════
//  NAVIGASI (SPA ROUTING)
// ══════════════════════════════════════════════

function setPage(page) {
    ['beranda', 'aspirasi', 'polling', 'leaderboard'].forEach(p => {
        const el = document.getElementById('page-' + p);
        if (el) el.style.display = p === page ? 'block' : 'none';
    });

    document.querySelectorAll('.nav-link').forEach(el =>
        el.classList.toggle('active', el.getAttribute('onclick')?.includes(page))
    );

    if (page === 'beranda') renderFeatured();
    if (page === 'aspirasi') renderAspirasi();
    if (page === 'polling') renderPolling();
    if (page === 'leaderboard') renderLeaderboard();

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function filterCategory(cat, el) {
    currentFilter = cat;
    document.querySelectorAll('.category-chip').forEach(c => {
        c.style.background = '#ede8ff';
        c.style.color = 'var(--primary)';
    });
    el.style.background = 'var(--primary)';
    el.style.color = '#fff';
    renderAspirasi();
}
