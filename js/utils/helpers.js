// ══════════════════════════════════════════════
//  HELPER FUNCTIONS
// ══════════════════════════════════════════════

function tsNow() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0')
        + ' ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
}

function formatWaktu(ts) {
    if (!ts) return '-';
    const diff = Math.floor((Date.now() - new Date(ts)) / 1000);
    if (diff < 60) return 'Baru saja';
    if (diff < 3600) return Math.floor(diff / 60) + ' menit lalu';
    if (diff < 86400) return Math.floor(diff / 3600) + ' jam lalu';
    return Math.floor(diff / 86400) + ' hari lalu';
}

function updateStats() {
    const statTotal = document.getElementById('stat-total');
    const statVotes = document.getElementById('stat-votes');
    const statSelesai = document.getElementById('stat-selesai');

    if (statTotal) statTotal.textContent = aspirasi.length;
    
    const totalVotes = aspirasi.reduce((s, a) => s + a.votes, 0);
    if (statVotes) statVotes.textContent = totalVotes >= 1000
        ? (totalVotes / 1000).toFixed(1) + 'K' : totalVotes;
    
    if (statSelesai) statSelesai.textContent = aspirasi.filter(a => a.status === 'selesai').length;
}
