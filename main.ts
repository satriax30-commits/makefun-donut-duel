import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = `Donat Bu Tini - 1 kg tepung protein tinggi.

Bahan: 1000 g tepung protein tinggi, 11 g ragi instan, 100 g gula pasir, 4 butir telur (~200 g), 550 ml susu hangat 37°C, 80 g mentega suhu ruang, 15 g garam.

Uleni 12 menit sampai kalis dan elastis, lalu istirahatkan 10 menit supaya gluten kuat rileks. Proofing pertama 45 menit sampai mengembang 2x, kempiskan, bentuk 24 donat, proofing kedua 30 menit. Goreng di minyak 170-175°C, 60-90 detik per sisi sampai cokelat keemasan.

Topping 1: glaze gula - 200 g gula halus + 45 ml susu, celup saat donat masih hangat. Topping 2: cokelat meses - lelehkan 150 g dark chocolate, taburi meses warna-warni.

Tips: (1) minyak harus 170°C, kalau kurang panas donat menyerap minyak; (2) jangan over-proofing, tekan ringan - kalau balik perlahan, siap goreng; (3) simpan dalam wadah tertutup dengan selembar tisu, tetap lembut 2 hari. Bu Tini menjual 300 donat tiap Sabtu pagi - dan rahasianya bukan resepnya, melainkan ia selalu mencicipi yang pertama.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
