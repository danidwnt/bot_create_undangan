import { parseGondongan } from '../parser/gondongan.js';
import { formatAddress } from '../parser/format.js';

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

const { data } = parseGondongan(sample);

function toThemeDateTime(event) {
  if (!event) return '';
  if (event.dateISO) {
    const time =
      String(event.time || '').match(/(\d{1,2})[.:](\d{2})/)?.slice(1, 3) ||
      null;
    const hh = time ? String(time[0]).padStart(2, '0') : '08';
    const mm = time ? time[1] : '00';
    return `${event.dateISO} ${hh}:${mm}`;
  }
  return '';
}

const events = data.events || [];
const akad =
  events.find((e) => /akad/i.test(e.name || '')) ||
  (events[0] && !/resepsi/i.test(events[0].name || '') ? events[0] : null);
const resepsi =
  events.find((e) => /resepsi/i.test(e.name || '')) ||
  events.find((e) => e !== akad) ||
  events[0];
const extra = events.find((e) => e !== akad && e !== resepsi);

const eventFields = {
  menu_event: 'Event',
  title_event: resepsi?.name || 'Resepsi',
  date: toThemeDateTime(resepsi),
  date_end: resepsi?.timeEnd || '',
  timezone: data.timezone || 'WIB',
  location: formatAddress(resepsi?.place || ''),
  address: formatAddress(resepsi?.address || ''),
  calender: 'yes',
  calender_btn: 'Add to Calendar',
  akad_section: akad ? 'enable' : 'disable',
  event_section: extra ? 'yes' : 'no',
};
if (akad) {
  eventFields.akad_title = akad.name || 'Akad Nikah';
  eventFields.akad_date = toThemeDateTime(akad);
  eventFields.akad_date_end = akad.timeEnd || '';
  eventFields.akad_location = formatAddress(akad.place || '');
  eventFields.akad_address = formatAddress(akad.address || '');
}
if (extra) {
  eventFields.event_menu = 'Event';
  eventFields.event_title = extra.name || 'Ngunduh Mantu';
  eventFields.event_description = 'Jangan lupa juga untuk hadir di acara kami';
  eventFields.newevent_date = toThemeDateTime(extra);
  eventFields.newevent_date_end = extra.timeEnd || '';
  eventFields.event_location = formatAddress(extra.place || '');
  eventFields.event_address = formatAddress(extra.address || '');
  eventFields.event_maps = extra.maps || '';
}

console.log('Generated eventFields:');
console.log(JSON.stringify(eventFields, null, 2));
