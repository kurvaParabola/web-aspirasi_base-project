// ══════════════════════════════════════════════
//  DOWNLOAD EXCEL (SheetJS)
// ══════════════════════════════════════════════

function downloadExcel() {
    const wb = XLSX.utils.book_new();
    const sorted = [...aspirasi].sort((a, b) => b.votes - a.votes);

    const HEAD_STYLE = {
        font: { bold: true, color: { rgb: 'FFFFFF' }, sz: 11 },
        fill: { patternType: 'solid', fgColor: { rgb: '6C3FD9' } },
        alignment: { horizontal: 'center', vertical: 'center', wrapText: true },
        border: { bottom: { style: 'medium', color: { rgb: '4A2D9C' } } }
    };
    const EVEN_STYLE = { fill: { patternType: 'solid', fgColor: { rgb: 'F3EEFF' } }, alignment: { vertical: 'top', wrapText: true } };
    const ODD_STYLE = { fill: { patternType: 'solid', fgColor: { rgb: 'FFFFFF' } }, alignment: { vertical: 'top', wrapText: true } };
    const TOTAL_STYLE = { font: { bold: true }, fill: { patternType: 'solid', fgColor: { rgb: 'FFF0E5' } }, alignment: { horizontal: 'center' } };

    // Sheet 1 — Semua Aspirasi
    const s1data = [
        ['No', 'Tanggal', 'Nama', 'Kelas', 'Kategori', 'Judul Aspirasi', 'Isi Aspirasi', 'Jumlah Dukungan', 'Status']
    ];
    sorted.forEach((a, i) => s1data.push([
        i + 1, a.tanggal || '-', a.nama, a.kelas,
        (kategoriLabel[a.kategori] || a.kategori).replace(/[^\w\s]/gu, '').trim(),
        a.judul, a.isi, a.votes,
        (statusLabel[a.status]?.text || a.status).replace(' ✓', '')
    ]));

    const ws1 = XLSX.utils.aoa_to_sheet(s1data);
    ws1['!cols'] = [{ wch: 4 }, { wch: 18 }, { wch: 18 }, { wch: 10 }, { wch: 14 }, { wch: 36 }, { wch: 62 }, { wch: 16 }, { wch: 12 }];
    ws1['!rows'] = [{ hpt: 28 }];

    for (let c = 0; c < 9; c++) {
        const ref = XLSX.utils.encode_cell({ r: 0, c });
        if (ws1[ref]) ws1[ref].s = HEAD_STYLE;
    }
    for (let r = 1; r <= sorted.length; r++) {
        const rowStyle = r % 2 === 0 ? EVEN_STYLE : ODD_STYLE;
        for (let c = 0; c < 9; c++) {
            const ref = XLSX.utils.encode_cell({ r, c });
            if (ws1[ref]) ws1[ref].s = { ...rowStyle, alignment: { ...rowStyle.alignment, horizontal: c === 7 ? 'center' : 'left' } };
        }
    }
    XLSX.utils.book_append_sheet(wb, ws1, 'Semua Aspirasi');

    // Sheet 2 — Rekap per Kategori
    const s2data = [['Kategori', 'Jumlah Aspirasi', 'Total Dukungan', 'Rata-rata Dukungan']];
    ['fasilitas', 'akademik', 'ekskul', 'kantin', 'kebijakan'].forEach(kat => {
        const list = aspirasi.filter(a => a.kategori === kat);
        const tv = list.reduce((s, a) => s + a.votes, 0);
        s2data.push([
            (kategoriLabel[kat] || kat).replace(/[^\w\s]/gu, '').trim(),
            list.length, tv,
            list.length ? parseFloat((tv / list.length).toFixed(1)) : 0
        ]);
    });
    const totV = aspirasi.reduce((s, a) => s + a.votes, 0);
    s2data.push(['TOTAL', aspirasi.length, totV, aspirasi.length ? parseFloat((totV / aspirasi.length).toFixed(1)) : 0]);

    const ws2 = XLSX.utils.aoa_to_sheet(s2data);
    ws2['!cols'] = [{ wch: 22 }, { wch: 18 }, { wch: 18 }, { wch: 22 }];
    for (let c = 0; c < 4; c++) { const ref = XLSX.utils.encode_cell({ r: 0, c }); if (ws2[ref]) ws2[ref].s = HEAD_STYLE; }
    for (let r = 1; r < s2data.length - 1; r++)
        for (let c = 0; c < 4; c++) { const ref = XLSX.utils.encode_cell({ r, c }); if (ws2[ref]) ws2[ref].s = { alignment: { horizontal: 'center' } }; }
    const totRow2 = s2data.length - 1;
    for (let c = 0; c < 4; c++) { const ref = XLSX.utils.encode_cell({ r: totRow2, c }); if (ws2[ref]) ws2[ref].s = TOTAL_STYLE; }
    XLSX.utils.book_append_sheet(wb, ws2, 'Rekap per Kategori');

    // Sheet 3 — Rekap per Status
    const s3data = [['Status', 'Jumlah Aspirasi', 'Persentase (%)']];
    ['baru', 'ditinjau', 'diproses', 'selesai'].forEach(st => {
        const cnt = aspirasi.filter(a => a.status === st).length;
        s3data.push([
            (statusLabel[st]?.text || st).replace(' ✓', ''),
            cnt,
            aspirasi.length ? parseFloat((cnt / aspirasi.length * 100).toFixed(1)) : 0
        ]);
    });
    s3data.push(['TOTAL', aspirasi.length, 100]);

    const ws3 = XLSX.utils.aoa_to_sheet(s3data);
    ws3['!cols'] = [{ wch: 16 }, { wch: 18 }, { wch: 18 }];
    for (let c = 0; c < 3; c++) { const ref = XLSX.utils.encode_cell({ r: 0, c }); if (ws3[ref]) ws3[ref].s = HEAD_STYLE; }
    for (let r = 1; r < s3data.length - 1; r++)
        for (let c = 0; c < 3; c++) { const ref = XLSX.utils.encode_cell({ r, c }); if (ws3[ref]) ws3[ref].s = { alignment: { horizontal: 'center' } }; }
    const totRow3 = s3data.length - 1;
    for (let c = 0; c < 3; c++) { const ref = XLSX.utils.encode_cell({ r: totRow3, c }); if (ws3[ref]) ws3[ref].s = TOTAL_STYLE; }
    XLSX.utils.book_append_sheet(wb, ws3, 'Rekap per Status');

    // Download
    const d = new Date();
    const tgl = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    XLSX.writeFile(wb, `Rekap_Aspirasi_SuaraKita_${tgl}.xlsx`);
    showToast('📥 File Excel berhasil diunduh!', '#1d4ed8');
}
