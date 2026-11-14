import { switchSite } from '../config.js';
import { ZeyaAuth } from '../zeya/auth.js';
import { ZeyaInvitationEditor } from '../zeya/edit.js';
import { parseGondongan } from '../parser/gondongan.js';

const sample = `📋 Data undangan digital — mohon digunakan sebagai acuan pembuatan

Tema: Zeya Harmony
* Agama undangan: Islam

Data pengantin
* Foto: kirim manual via WhatsApp, maks. 12 foto (format WA HD, bukan Google Drive/file)
* Judul lagu: My Heart
* Link YouTube: https://youtu.be/ouB5Gu19gVU?si=NWlVDVrFcZe9OsC8
* Pakai amplop digital: Ya
* Amplop digital (maks. 3):
    (1)
    • Nama pemilik: Ahmad Khoirul Sodikin
    • No rekening: 570401026317535
    • Bank / e-wallet: BRI
    (2)
    • Nama pemilik: Ahmad Khoirul Sodikin
    • No rekening: 081527687610
    • Bank / e-wallet: Dana
* Urutan nama di undangan terlebih dahulu: Pria lebih dulu


(1) Wanita
    • Nama lengkap: Ilmi Nur Laili
    • Nama panggilan: Ilmi
    • Putri ke: 1
    • Nama orang tua: Alm. Satupan & Imroatus Solikhah

(2) Pria
    • Nama lengkap: Ahmad Khoirul Sodikin
    • Nama panggilan: Irul
    • Putra ke: 3
    • Nama orang tua: Waris & Sukamti

(3) Akad nikah
    • Hari & tanggal: Minggu, 6 Desember 2026
    • Jam: 07.00 WIB - Selesai
    • Alamat: Jalan Ibrahim, RT.3/RW.1, Dsn. Pakis Wetan, Ds. Pakis, Trowulan ((ketring Dua Putri)), KAB. MOJOKERTO, TROWULAN, JAWA TIMUR, ID, 61362
    • Tempat: Kediaman Mempelai Wanita
    • Tautan (link) Google Maps: https://maps.app.goo.gl/advTFVVA2PdS8u4V7?g_st=ac

(4) Resepsi
    • Hari & tanggal: Minggu, 6 Desember 2026
    • Jam: 09.00 WIB - Selesai
    • Tempat: Kediaman Mempelai Wanita
    • Alamat: Jalan Ibrahim, RT.3/RW.1, Dsn. Pakis Wetan, Ds. Pakis, Trowulan ((ketring Dua Putri)), KAB. MOJOKERTO, TROWULAN, JAWA TIMUR, ID, 61362
    • Tautan (link) Google Maps: https://maps.app.goo.gl/advTFVVA2PdS8u4V7?g_st=ac

(5) Ngunduh mantu
    • Hari & tanggal: Sabtu, 27 Maret 2027
    • Jam: 08.00 WIB - Selesai
    • Tempat: Kediaman Mempelai Pria
    • Alamat: Jl. Mekar Mukti RT 001 RW 001 SP4B Ds. Pakuan Baru Kec. Pakuan Ratu Kab. Way Kanan Provinsi Lampung
    • Tautan (link) Google Maps: https://maps.app.goo.gl/Xd27DqUgyyeApYp58?g_st=ac

Catatan:
* Pesanan yang sudah dalam proses pembuatan tidak dapat dibatalkan.
* Desain mengikuti contoh tema / demo yang dipilih.

Dengan mengirim pesan ini, saya menyatakan telah setuju dengan ketentuan di atas. Terima kasih.`;

switchSite('invmoment');
const auth = new ZeyaAuth();
const editor = new ZeyaInvitationEditor(auth);
const postId = '37582';

const { data } = parseGondongan(sample);
data.slug = 'irul-ilmi';

console.log('Running fillInvitation on postId:', postId);
const result = await editor.fillInvitation(postId, data);
console.log('Fill result sections:', result.sections);
console.log('Fill result warnings:', result.warnings);
console.log('Fill result failed:', result.failed);
console.log('Fill result ok:', result.ok);
