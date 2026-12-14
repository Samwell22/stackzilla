# Art Lab notes
Fase 1A LOLOS 2026-12-13 (koki, papan WARUNG, menara, HANGRY, siluet).
Micro-fix 1A diterapkan saat integrasi ke game utama, bukan bikin ulang 1A:
1. Rapatkan pangkal duri ke-4 Stackzilla (tanpa celah siluet), majukan moncong/rahang ~20px.
2. Lampion kanan atas 6 -> 3-4 buah, jarak longgar seperti kiri.
3. Bersihkan artefak dua segitiga putih kecil di atas alis Stackzilla state PANIC.
Arsitektur terkunci: satu renderer Canvas 2D, Path2D sprite, conic gradient foil,
layout terukur anti-tabrakan, banner TASTE x HEIGHT x MULT = TOTAL,
Bumbu Rahasia +10%/resep hilang separuh saat WOBBLED, audio 5 instrumen inti.
Fase 1B LOLOS 2026-12-13 (13 makanan + 3 menara variasi).
Catatan integrasi Fase 4 dari 1B:
4. Botol saus TIDAK boleh muncul di puncak menara (screenshot Menara NASI CAMPUR
   masih ada botol merah kecil kanan atas); botol hanya art kartu. Verifikasi ulang.
5. Crab Tank: rapikan gerigi putih bawah capit kiri agar tidak mencuat keluar
   kontur capit; naikkan tangkai mata ke tepi atas cangkang.
6. Bintik tempe terlalu teratur (terbaca waffle); acak ukuran/jaraknya.
7. Capit kanan Crab Tank masih seperti daun; bentuk ulang jadi capit kecil.
8. Profil kepala Durian Brute hilang di siluet; pisahkan kepala dari cangkang.
Fase 2 LOLOS 2026-12-13 (meja kayu, banner 2 zona, 5 kartu, thumbnail 315).
Catatan integrasi Fase 4 dari UI:
9. Nama kartu tag BASE (header kuning): teks tinta gelap #1E1633, bukan putih.
10. Skala Gold Tumpeng di art box diperkecil (kerucut+bendera utuh); art kartu
    Secret Sauce pakai ikon botol/toples saus tanda hati, bukan drip terpotong.
11. Api LETHAL di atas TOTAL: kurva Bezier lidah api organik bergoyang,
    bukan gerigi segitiga kaku.
12. Ikon 2 slot Relic HUD diperbesar; ikon Deck = 2 kartu bertumpuk.
    Data Rice di game utama tetap Cost 1 / +8 Taste (ui-lab cuma mock 0/+3).
