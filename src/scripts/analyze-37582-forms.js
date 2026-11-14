import fs from 'node:fs';

const html = fs.readFileSync('tmp-edit-37582.html', 'utf8');

// Find all forms with data-form-id
const formMatches = [...html.matchAll(/<form[^>]*data-form-id=["'](\d+)["'][^>]*>([\s\S]*?)<\/form>/gi)];
console.log('Total JetForms matched:', formMatches.length);

for (const m of formMatches) {
  const formId = m[1];
  const body = m[2];
  // extract form title or heading nearby
  const inputs = [...body.matchAll(/name=["']([^"']+)["']/gi)].map(x => x[1]);
  // filter unique
  const uniqueInputs = [...new Set(inputs)];
  console.log(`\n=== Form ID: ${formId} ===`);
  console.log('Fields:', uniqueInputs.join(', '));
}
