import { parseGondongan } from '../parser/gondongan.js';

const sample = `\u{1F4CB} Data undangan digital \u2014 mohon digunakan sebagai acuan pembuatan

Tema: Zeya Harmony
* Agama undangan: Islam

Data pengantin
* Foto: kirim manual via WhatsApp, maks. 12 foto (format WA HD, bukan Google Drive/file)
* Judul lagu: My Heart
* Link YouTube: https://youtu.be/ouB5Gu19gVU?si=NWlVDVrFcZe9OsC8
* Pakai amplop digital: Ya
* Amplop digital (maks. 3):
    (1)
    \u2022 Nama pemilik: Ahmad Khoirul Sodikin
    \u2022 No rekening: 570401026317535
    \u2022 Bank / e-wallet: BRI
    (2)
    \u2022 Nama pemilik: Ahmad Khoirul Sodikin
    \u2022 No rekening: 081527687610
    \u2022 Bank / e-wallet: Dana
* Urutan nama di undangan terlebih dahulu: Pria lebih dulu


(1) Wanita
    \u2022 Nama lengkap: Ilmi Nur Laili
    \u2022 Nama panggilan: Ilmi
    \u2022 Putri ke: 1
    \u2022 Nama orang tua: Alm. Satupan & Imroatus Solikhah

(2) Pria
    \u2022 Nama lengkap: Ahmad Khoirul Sodikin
    \u2022 Nama panggilan: Irul
    \u2022 Putra ke: 3
    \u2022 Nama orang tua: Waris & Sukamti

(3) Akad nikah
    \u2022 Hari & tanggal: Minggu, 6 Desember 2026
    \u2022 Jam: 07.00 WIB - Selesai
    \u2022 Alamat: Jalan Ibrahim, RT.3/RW.1, Dsn. Pakis Wetan, Ds. Pakis, Trowulan ((ketring Dua Putri)), KAB. MOJOKERTO, TROWULAN, JAWA TIMUR, ID, 61362
    \u2022 Tempat: Kediaman Mempelai Wanita
    \u2022 Tautan (link) Google Maps: https://maps.app.goo.gl/advTFVVA2PdS8u4V7?g_st=ac

(4) Resepsi
    \u2022 Hari & tanggal: Minggu, 6 Desember 2026
    \u2022 Jam: 09.00 WIB - Selesai
    \u2022 Tempat: Kediaman Mempelai Wanita
    \u2022 Alamat: Jalan Ibrahim, RT.3/RW.1, Dsn. Pakis Wetan, Ds. Pakis, Trowulan ((ketring Dua Putri)), KAB. MOJOKERTO, TROWULAN, JAWA TIMUR, ID, 61362
    \u2022 Tautan (link) Google Maps: https://maps.app.goo.gl/advTFVVA2PdS8u4V7?g_st=ac

(5) Ngunduh mantu
    \u2022 Hari & tanggal: Sabtu, 27 Maret 2027
    \u2022 Jam: 08.00 WIB - Selesai
    \u2022 Tempat: Kediaman Mempelai Pria
    \u2022 Alamat: Jl. Mekar Mukti RT 001 RW 001 SP4B Ds. Pakuan Baru Kec. Pakuan Ratu Kab. Way Kanan Provinsi Lampung
    \u2022 Tautan (link) Google Maps: https://maps.app.goo.gl/Xd27DqUgyyeApYp58?g_st=ac

Catatan:
* Pesanan yang sudah dalam proses pembuatan tidak dapat dibatalkan.
* Desain mengikuti contoh tema / demo yang dipilih.

Dengan mengirim pesan ini, saya menyatakan telah setuju dengan ketentuan di atas. Terima kasih.`;

const { data, errors, warnings } = parseGondongan(sample);
console.log('=== ERRORS ===');
console.log(errors);
console.log('\\n=== WARNINGS ===');
console.log(warnings);
console.log('\\n=== EVENTS ===');
console.log(JSON.stringify(data.events, null, 2));
console.log('\\n=== EVENT COUNT ===');
console.log(data.events.length);
