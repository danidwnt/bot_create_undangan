import fs from 'node:fs';

const html = fs.readFileSync('tmp-invmoment-edit-32851.html', 'utf8');
const eventForm = html.match(/<form id="form--event"[\s\S]*?<\/form>/i)?.[0];
if (!eventForm) {
  console.log('form--event not found!');
} else {
  console.log(eventForm);
}
