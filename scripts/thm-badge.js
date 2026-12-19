const { chromium } = require('playwright');

(async () => {
  const id = process.env.THM_USER_PUBLIC_ID;
  if (!id) {
    console.error('THM_USER_PUBLIC_ID is not set');
    process.exit(1);
  }

  const url = `https://tryhackme.com/api/v2/badges/public-profile?userPublicId=${id}&theme=dark`;
  const browser = await chromium.launch();
  const page = await browser.newPage({
    viewport: { width: 400, height: 172 },
    deviceScaleFactor: 2,
  });

  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);

  const text = await page.textContent('body');
  if (/Security Checkpoint|Failed to verify/i.test(text)) {
    console.error('Blocked by bot protection, badge not updated');
    await browser.close();
    process.exit(1);
  }

  await page.screenshot({ path: 'assets/tryhackme-badge.png' });
  await browser.close();
})();
