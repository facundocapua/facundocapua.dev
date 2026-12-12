// Renders /cv (en) and /es/cv from the built site into public/ PDFs using the
// locally installed Google Chrome. Run after `astro build`; rebuild afterwards
// so the download button appears (the CV page only shows it when the file exists).
import { preview } from 'astro';
import { chromium } from 'playwright-core';

const server = await preview({ server: { port: 4329 }, logLevel: 'warn' });
const browser = await chromium.launch({ channel: 'chrome' });
try {
  const page = await browser.newPage();
  for (const [path, locale] of [['/cv', 'en'], ['/es/cv', 'es']]) {
    await page.goto(`http://localhost:4329${path}`, { waitUntil: 'networkidle' });
    await page.emulateMedia({ media: 'print', colorScheme: 'light' });
    await page.pdf({
      path: `public/facundo-capua-cv-${locale}.pdf`,
      format: 'A4',
      printBackground: true,
      margin: { top: '14mm', bottom: '14mm', left: '14mm', right: '14mm' },
    });
    console.log(`public/facundo-capua-cv-${locale}.pdf`);
  }
} finally {
  await browser.close();
  await server.stop();
}
