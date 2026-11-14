import fs from 'node:fs';
import { switchSite } from '../config.js';
import { ZeyaAuth } from '../zeya/auth.js';
import { ZeyaInvitationEditor } from '../zeya/edit.js';

switchSite('invmoment');
const auth = new ZeyaAuth();
const edit = new ZeyaInvitationEditor(auth);
const postId = '32851';

const html = await edit.getEditPage(postId);
fs.writeFileSync('tmp-after-event.html', html);
const form = html.match(/<form id="form--event"[\s\S]*?<\/form>/i)?.[0];
console.log('--- FORM--EVENT AFTER SUBMIT ---');
console.log(form);
