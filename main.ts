// Kunang-Kunang Jam Dua Pagi (The 2 A.M. Firefly)
// Program entri make.fun: menulis teks resep final ke entry.txt.
// Deterministik: keluaran yang sama persis di setiap jalan.
// Jalur keluaran default /output/entry.txt; arahkan lewat OUTPUT_PATH.

const fs = require("node:fs");
const path = require("node:path");

const recipe = `Kunang-Kunang Jam Dua Pagi (The 2 A.M. Firefly)
Satu iris tebal roti putih, alas manis-pedas-asin untuk teman lapar jam dua pagi.

Bahan:
- Mentega asin, 1 sdm
- Madu cair, 2 sdt
- Serpih cabai, sejumput
- Garam laut serpih, sejumput

Cara membuat:
1. Panggang roti sampai tepinya berderak renyah keemasan, tengahnya tetap lembut.
2. Oles mentega asin tebal-tebal selagi roti masih panas, sampai meleleh masuk ke remah.
3. Tuang madu perlahan sampai menggenang berkilau, lalu tabur serpih cabai dan garam laut serpih. Panas cabai datang belakangan di belakang manis, renyah asin garam menutupnya.
`;

const outPath = process.env.OUTPUT_PATH || "/output/entry.txt";
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, recipe, "utf8");

// Validasi: baca kembali dan pastikan file tertulis utuh sebelum selesai.
// writeFileSync sudah throw bila gagal, tapi tulisan parsial yang diam-diam
// lolos (mis. disk penuh) harus gagal keras, bukan mengirim resep setengah.
const written = fs.readFileSync(outPath, "utf8");
if (written !== recipe) {
  throw new Error(
    `entry.txt tidak tertulis utuh: ${written.length} dari ${recipe.length} karakter`
  );
}
