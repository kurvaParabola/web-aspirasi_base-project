// ══════════════════════════════════════════════
//  RENDER FUNCTIONS
// ══════════════════════════════════════════════

function cardHTML(a) {
    const k = kategoriColor[a.kategori] || { bg: '#f3f4f6', color: '#374151' };
    const s = statusLabel[a.status] || statusLabel.baru;
    const preview = a.isi.length > 120 ? a.isi.slice(0, 120) + '…' : a.isi;
    return `
        <div class="card" style="padding:22px;">
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
                <span class="badge" style="background:${k.bg};color:${k.color};">${kategoriLabel[a.kategori] || a.kategori}</span>
                <span class="badge" style="background:${s.bg};color:${s.color};">${s.text}</span>
            </div>
            <h3 style="font-weight:700;font-size:16px;margin-bottom:8px;color:#1a0a4e;line-height:1.4;">${a.judul}</h3>
            <p style="color:#777;font-size:13px;line-height:1.6;margin-bottom:16px;">${preview}</p>
            <div style="display:flex;align-items:center;justify-content:space-between;border-top:1px solid #f0eeff;padding-top:12px;">
                <div style="font-size:12px;color:#aaa;">
                    <span style="font-weight:600;color:#555;">${a.nama}</span> · ${a.kelas} · ${formatWaktu(a.tanggal)}
                </div>
                <button class="vote-btn ${a.voted ? 'voted' : ''}" onclick="vote(${a.id},this)">
                    <span>👍</span><span class="vote-count">${a.votes}</span>
                </button>
            </div>
        </div>`;
}

function renderFeatured() {
    const top3 = [...aspirasi].sort((a, b) => b.votes - a.votes).slice(0, 3);
    const el = document.getElementById('featured-cards');
    if (el) el.innerHTML = top3.map(cardHTML).join('');
    updateStats();
}

function renderAspirasi() {
    const list = currentFilter === 'semua' ? aspirasi : aspirasi.filter(a => a.kategori === currentFilter);
    const el = document.getElementById('aspirasi-list');
    if (el) {
        el.innerHTML = list.length
            ? list.map(cardHTML).join('')
            : '<p style="color:#aaa;text-align:center;grid-column:1/-1;padding:40px;">Belum ada aspirasi untuk kategori ini.</p>';
    }
}

function renderLeaderboard() {
    const el = document.getElementById('leaderboard-list');
    if (!el) return;
    el.innerHTML = [...aspirasi]
        .sort((a, b) => b.votes - a.votes)
        .map((a, i) => {
            const medal = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `${i + 1}.`;
            const k = kategoriColor[a.kategori] || { bg: '#f3f4f6', color: '#374151' };
            return `
                <div class="card" style="padding:18px;display:flex;align-items:center;gap:16px;">
                    <div style="font-size:${i < 3 ? '28' : '18'}px;min-width:40px;text-align:center;font-weight:700;color:#888;">${medal}</div>
                    <div style="flex:1;">
                        <div style="margin-bottom:4px;">
                            <span class="badge" style="background:${k.bg};color:${k.color};font-size:10px;">${kategoriLabel[a.kategori] || a.kategori}</span>
                        </div>
                        <div style="font-weight:700;font-size:14px;color:#1a0a4e;">${a.judul}</div>
                        <div style="font-size:12px;color:#aaa;margin-top:2px;">${a.nama} · ${a.kelas}</div>
                    </div>
                    <div style="text-align:right;">
                        <div class="stat-num" style="font-size:22px;font-weight:800;color:var(--primary);">${a.votes}</div>
                        <div style="font-size:11px;color:#aaa;">dukungan</div>
                    </div>
                </div>`;
        }).join('');
}

function renderPolling() {
    const el = document.getElementById('polling-list');
    if (!el) return;
    el.innerHTML = pollings.map(p => {
        const total = p.opsi.reduce((s, o) => s + o.votes, 0);
        return `
            <div class="card" style="padding:24px;">
                <h3 style="font-weight:700;font-size:17px;margin-bottom:18px;color:#1a0a4e;">📊 ${p.judul}</h3>
                ${p.opsi.map((o, i) => {
                    const pct = total ? Math.round(o.votes / total * 100) : 0;
                    const isVoted = p.voted === i;
                    return `
                        <div style="margin-bottom:14px;">
                            <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
                                <span style="font-size:14px;font-weight:${isVoted ? 700 : 500};color:${isVoted ? 'var(--primary)' : '#333'};">${o.text}</span>
                                <span style="font-size:13px;font-weight:700;color:var(--primary);">${pct}%</span>
                            </div>
                            <div class="progress-bar" style="cursor:${p.voted === null ? 'pointer' : 'default'};" onclick="votePolling(${p.id},${i})">
                                <div class="progress-fill" style="width:${pct}%;background:${isVoted ? 'var(--primary)' : '#a78bfa'};"></div>
                            </div>
                            <div style="font-size:11px;color:#aaa;margin-top:3px;">${o.votes} suara</div>
                        </div>`;
                }).join('')}
                <div style="font-size:12px;color:#bbb;margin-top:8px;border-top:1px solid #f0eeff;padding-top:10px;">
                    Total ${total} suara · ${p.voted !== null ? '<span style="color:var(--green);">✓ Sudah memberikan suara</span>' : 'Klik opsi untuk vote'}
                </div>
            </div>`;
    }).join('');
}
