import { switchSite } from '../config.js';
import { ZeyaAuth } from '../zeya/auth.js';
import { ZeyaInvitationEditor } from '../zeya/edit.js';

switchSite('invmoment');
const auth = new ZeyaAuth();
const edit = new ZeyaInvitationEditor(auth);
const html = await edit.getEditPage('37582');
const form11463 = html.match(/<form[^>]*data-form-id=["']11463["'][^>]*>([\s\S]*?)<\/form>/i)?.[0] || '';
const inputs = [...form11463.matchAll(/<(?:input|textarea|select)[^>]*name=["']([^"']+)["'][^>]*>/gi)];
for (const m of inputs) {
  const full = m[0];
  const name = m[1];
  const val = full.match(/value=["']([^"']*)["']/i)?.[1] || '';
  if (name.startsWith('_nama_acara') || name.startsWith('_tanggal_acara') || name.startsWith('_waktu_acara') || name.startsWith('_lokasi_acara')) {
    console.log(name, '=', val);
  }
}
