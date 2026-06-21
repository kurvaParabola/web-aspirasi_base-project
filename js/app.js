// ══════════════════════════════════════════════
//  APP INITIALIZATION — Load HTML Partials
// ══════════════════════════════════════════════

/**
 * Loads an HTML partial into a target container element.
 * @param {string} url 
 * @param {string} containerId 
 * @returns {Promise<void>}
 */
async function loadPartial(url, containerId) {
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`Failed to load ${url}: ${response.status}`);
        const html = await response.text();
        document.getElementById(containerId).innerHTML = html;
    } catch (error) {
        console.error(`Error loading partial ${url}:`, error);
    }
}

/**
 * Initialize the application by loading all HTML partials
 * then rendering the default page.
 */
async function initApp() {
    // Load components
    await Promise.all([
        loadPartial('html/components/navbar.html', 'component-navbar'),
        loadPartial('html/components/footer.html', 'component-footer'),
        loadPartial('html/components/modal.html', 'component-modal'),
    ]);

    // Load pages
    await Promise.all([
        loadPartial('html/pages/beranda.html', 'page-container-beranda'),
        loadPartial('html/pages/aspirasi.html', 'page-container-aspirasi'),
        loadPartial('html/pages/polling.html', 'page-container-polling'),
        loadPartial('html/pages/leaderboard.html', 'page-container-leaderboard'),
    ]);

    // Initialize modal event listener after it's loaded
    const modal = document.getElementById('modal');
    if (modal) {
        modal.addEventListener('click', e => {
            if (e.target === e.currentTarget) closeModal();
        });
    }

    // Render default page
    updateStats();
    renderFeatured();
}

// Start the app
initApp();
