// ══════════════════════════════════════════════
//  VOTE FUNCTIONS
// ══════════════════════════════════════════════

function vote(id, btn) {
    const a = aspirasi.find(x => x.id === id);
    if (!a) return;
    a.voted = !a.voted;
    a.votes += a.voted ? 1 : -1;
    btn.classList.toggle('voted', a.voted);
    btn.querySelector('.vote-count').textContent = a.votes;
    saveAspirasi();
    updateStats();
}

function votePolling(pollId, opsiIdx) {
    const p = pollings.find(x => x.id === pollId);
    if (!p || p.voted !== null) return;
    p.voted = opsiIdx;
    p.opsi[opsiIdx].votes++;
    renderPolling();
}
