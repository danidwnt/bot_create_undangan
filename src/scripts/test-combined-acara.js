import { switchSite } from '../config.js';
import { ZeyaAuth } from '../zeya/auth.js';
import { ZeyaInvitationEditor } from '../zeya/edit.js';

switchSite('invmoment');
const auth = new ZeyaAuth();
const edit = new ZeyaInvitationEditor(auth);
const postId = '37582';

const html = await edit.getEditPage(postId);
edit.useEditContext(html);

console.log('Discovered Form IDs:', edit._formIds);

// Submit form 11463 with Acara 1, 2, and 3
const payload = {
  _nama_acara_1: 'Akad Nikah',
  _tanggal_acara_1: '2026-12-06',
  _waktu_acara_1: '07.00 WIB - Selesai',
  _lokasi_acara_1: 'Kediaman Mempelai Wanita',
  _alamat_acara_1: 'Jalan Ibrahim, RT.3/RW.1, Dsn. Pakis Wetan, Ds. Pakis, Trowulan ((ketring Dua Putri)), KAB. MOJOKERTO, TROWULAN, JAWA TIMUR, ID, 61362',
  _gmaps_link_acara_1: 'https://maps.app.goo.gl/advTFVVA2PdS8u4V7?g_st=ac',
  _acara_kedua: 'yes',
  _nama_acara_2: 'Resepsi',
  _tanggal_acara_2: '2026-12-06',
  _waktu_acara_2: '09.00 WIB - Selesai',
  _lokasi_acara_2: 'Kediaman Mempelai Wanita',
  _alamat_acara_2: 'Jalan Ibrahim, RT.3/RW.1, Dsn. Pakis Wetan, Ds. Pakis, Trowulan ((ketring Dua Putri)), KAB. MOJOKERTO, TROWULAN, JAWA TIMUR, ID, 61362',
  _gmaps_link_acara_2: 'https://maps.app.goo.gl/advTFVVA2PdS8u4V7?g_st=ac',
  _acara_ketiga: 'yes',
  _nama_acara_3: 'Ngunduh Mantu',
  _tanggal_acara_3: '2027-03-27',
  _waktu_acara_3: '08.00 WIB - Selesai',
  _lokasi_acara_3: 'Kediaman Mempelai Pria',
  _alamat_acara_3: 'Jl. Mekar Mukti RT 001 RW 001 SP4B Ds. Pakuan Baru Kec. Pakuan Ratu Kab. Way Kanan Provinsi Lampung',
  _gmaps_link_acara_3: 'https://maps.app.goo.gl/Xd27DqUgyyeApYp58?g_st=ac',
};

console.log('Submitting to form 11463...');
const res = await edit.submitForm(postId, '11463', payload);
console.log('Result:', res);
