import { switchSite } from '../config.js';
import { ZeyaAuth } from '../zeya/auth.js';
import { ZeyaInvitationEditor } from '../zeya/edit.js';

switchSite('invmoment');
const auth = new ZeyaAuth();
const edit = new ZeyaInvitationEditor(auth);
const postId = '32851';

try {
  console.log('Testing runThemeAction section_event for postId', postId);
  const eventFields = {
    menu_event: 'Event',
    title_event: 'Resepsi',
    date: '2026-12-06 09:00',
    date_end: 'Selesai',
    timezone: 'WIB',
    location: 'Kediaman Mempelai Wanita',
    address: 'Jalan Ibrahim, RT.3/RW.1, Dsn. Pakis Wetan, Ds. Pakis, Trowulan ((ketring Dua Putri)), KAB. MOJOKERTO, TROWULAN, JAWA TIMUR, ID, 61362',
    calender: 'yes',
    calender_btn: 'Add to Calendar',
    akad_section: 'enable',
    akad_title: 'Akad Nikah',
    akad_date: '2026-12-06 07:00',
    akad_date_end: 'Selesai',
    akad_location: 'Kediaman Mempelai Wanita',
    akad_address: 'Jalan Ibrahim, RT.3/RW.1, Dsn. Pakis Wetan, Ds. Pakis, Trowulan ((ketring Dua Putri)), KAB. MOJOKERTO, TROWULAN, JAWA TIMUR, ID, 61362',
    event_section: 'yes',
    event_menu: 'Event',
    event_title: 'Ngunduh Mantu',
    event_description: 'Jangan lupa juga untuk hadir di acara kami',
    newevent_date: '2027-03-27 08:00',
    newevent_date_end: 'Selesai',
    event_location: 'Kediaman Mempelai Pria',
    event_address: 'Jl. Mekar Mukti RT 001 RW 001 SP4B Ds. Pakuan Baru Kec. Pakuan Ratu Kab. Way Kanan Provinsi Lampung',
    event_maps: 'https://maps.app.goo.gl/Xd27DqUgyyeApYp58?g_st=ac',
  };

  const res = await edit.runThemeAction(postId, 'section_event', eventFields);
  console.log('Result:', JSON.stringify(res, null, 2));
} catch (err) {
  console.error('Error submitting section_event:', err);
}
