import fs from 'node:fs';
import { switchSite } from '../config.js';
import { ZeyaAuth } from '../zeya/auth.js';
import { ZeyaInvitationEditor } from '../zeya/edit.js';

switchSite('invmoment');
const auth = new ZeyaAuth();
const edit = new ZeyaInvitationEditor(auth);
const postId = '37582';

const html = await edit.getEditPage(postId);
fs.writeFileSync('tmp-edit-37582.html', html);

console.log('isThemeSectionEditor?', edit.isThemeSectionEditor(html));
const formEvent = html.match(/<form id="form--event"[\s\S]*?<\/form>/i)?.[0];
console.log('form--event present?', Boolean(formEvent));

const jetForms = [...html.matchAll(/data-form-id="(\d+)"/gi)].map(m => m[1]);
console.log('JetForm IDs found:', jetForms);

if (formEvent) {
  console.log('--- FORM--EVENT on 37582 ---');
  console.log(formEvent);
} else {
  // check what forms exist on 37582
  const forms = [...html.matchAll(/<form[^>]*id="([^"]+)"[^>]*>/gi)].map(m => m[1]);
  console.log('All form IDs:', forms);
}
