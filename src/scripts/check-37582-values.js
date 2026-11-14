import fs from 'node:fs';

const html = fs.readFileSync('tmp-edit-37582.html', 'utf8');

// check form 11463
const form11463 = html.match(/<form[^>]*data-form-id=["']11463["'][^>]*>([\s\S]*?)<\/form>/i)?.[0] || '';

console.log('--- Form 11463 (Acara) Content Length:', form11463.length);

const inputs = [...form11463.matchAll(/<(?:input|textarea|select)[^>]*name=["']([^"']+)["'][^>]*>/gi)];
for (const m of inputs) {
  const full = m[0];
  const name = m[1];
  const val = full.match(/value=["']([^"']*)["']/i)?.[1] || '';
  const checked = full.includes('checked');
  console.log(`${name} = "${val}" ${checked ? '[CHECKED]' : ''}`);
}

// Check Wanita form
console.log('\n--- Form Mempelai Wanita ---');
const formWanita = html.match(/<form[^>]*data-form-id=["']387["'][^>]*>([\s\S]*?)<\/form>/i)?.[0] || '';
const inputsW = [...formWanita.matchAll(/<(?:input|textarea|select)[^>]*name=["']([^"']+)["'][^>]*>/gi)];
for (const m of inputsW) {
  const full = m[0];
  const name = m[1];
  const val = full.match(/value=["']([^"']*)["']/i)?.[1] || '';
  console.log(`${name} = "${val}"`);
}

// Check Judul form
console.log('\n--- Form Judul ---');
const formJudul = html.match(/<form[^>]*data-form-id=["']11464["'][^>]*>([\s\S]*?)<\/form>/i)?.[0] || '';
const inputsJ = [...formJudul.matchAll(/<(?:input|textarea|select)[^>]*name=["']([^"']+)["'][^>]*>/gi)];
for (const m of inputsJ) {
  const full = m[0];
  const name = m[1];
  const val = full.match(/value=["']([^"']*)["']/i)?.[1] || '';
  console.log(`${name} = "${val}"`);
}
