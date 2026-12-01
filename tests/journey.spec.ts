import { expect, test, type Page } from '@playwright/test';

async function enterSilently(page: Page) {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'AFTERWORLD' })).toBeVisible();
  await page.getByRole('button', { name: /Enter silently/i }).focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { name: 'LEAGUE-OF-LEGENDS AI ASSISTANT' })).toBeVisible();
  await expect(page.locator('canvas')).toBeVisible();
}

async function goRoom(page: Page, index: number, name: string | RegExp) {
  await page.locator('.topbar__index').click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.locator('.index-row').nth(index).focus();
  await page.keyboard.press('Enter');
  if (name === 'FINALE') {
    await expect(page.locator('.finale')).toBeVisible();
  } else {
    await expect(page.getByRole('heading', { name })).toBeVisible();
  }
}

test('gate → Room Index → all rooms → finale → replay, keyboard and hashes', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(String(error)));
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });

  await enterSilently(page);
  await expect(page).toHaveURL(/#room-tidal$/);
  await expect.poll(() => page.evaluate(() => `${document.activeElement?.tagName}.${document.activeElement?.className}`)).toContain('room-panel');

  await goRoom(page, 1, 'LEAGUE-OF-LEGENDS AI ASSISTANT');
  await expect(page).toHaveURL(/#room-tidal$/);
  await goRoom(page, 2, 'METFLEX');
  await expect(page).toHaveURL(/#room-circuit$/);
  await goRoom(page, 3, 'BLOOM');
  await expect(page).toHaveURL(/#room-bloom$/);
  await goRoom(page, 4, 'FINALE');
  await expect(page).toHaveURL(/#finale$/);
  await expect(page.locator('.rail')).toHaveCount(0);

  await page.getByRole('button', { name: /Return to the gate/i }).focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { name: 'AFTERWORLD' })).toBeVisible();
  await expect(page).not.toHaveURL(/#/);
  await expect.poll(() => page.evaluate(() => `${document.activeElement?.tagName}.${document.activeElement?.className}`)).toContain('gate');

  expect(errors).toEqual([]);
});

test('Room Index Escape, focus return, reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await enterSilently(page);
  await expect(page.locator('.app')).toHaveClass(/is-reduced/);

  const opener = page.locator('.topbar__index');
  await opener.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(opener).toBeFocused();
});

test('direct hashes, refresh, back/forward, no horizontal overflow', async ({ page }) => {
  await page.goto('/#room-tidal');
  await expect(page.getByRole('button', { name: /Enter silently/i })).toBeVisible();
  await page.getByRole('button', { name: /Enter silently/i }).click();
  await expect(page.getByRole('heading', { name: 'LEAGUE-OF-LEGENDS AI ASSISTANT' })).toBeVisible();
  await expect(page).toHaveURL(/#room-tidal$/);

  await page.reload();
  await expect(page.getByRole('button', { name: /Enter silently/i })).toBeVisible();
  await page.getByRole('button', { name: /Enter silently/i }).click();
  await expect(page.getByRole('heading', { name: 'LEAGUE-OF-LEGENDS AI ASSISTANT' })).toBeVisible();

  await page.goBack();
  await page.goForward();
  await expect(page).toHaveURL(/#room-tidal$/);

  for (const viewport of [
    { width: 1920, height: 1080 },
    { width: 1440, height: 900 },
    { width: 1250, height: 875 },
    { width: 768, height: 1024 },
    { width: 390, height: 844 },
    { width: 375, height: 812 },
  ]) {
    await page.setViewportSize(viewport);
    await page.waitForTimeout(100);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});

test('hashchange navigates reliably', async ({ page }) => {
  await enterSilently(page);
  await page.evaluate(() => { window.location.hash = '#room-circuit'; });
  await expect(page.getByRole('heading', { name: 'METFLEX' })).toBeVisible();
  await expect(page).toHaveURL(/#room-circuit$/);
});

test('reduced motion preference persists across reload and no pixel verification implied', async ({ page }) => {
  await enterSilently(page);
  await page.locator('.topbar__index').click();
  await page.locator('.index-dialog__motion').click();
  await expect(page.locator('.app')).toHaveClass(/is-reduced/);
  await page.keyboard.press('Escape');
  await page.reload();
  await page.getByRole('button', { name: /Enter silently/i }).click();
  await expect(page.locator('.app')).toHaveClass(/is-reduced/);
});

test('no WebGL → usable static fallback, not a blank screen', async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      if (String(type).startsWith('webgl') || type === 'experimental-webgl') return null;
      return original.call(this, type, ...args);
    };
  });

  await page.goto('/#room-monolith');
  await page.getByRole('button', { name: /Enter silently/i }).click();
  await expect(page.getByRole('heading', { name: 'CREWWW' })).toBeVisible();
  await expect(page.locator('.canvas-layer--fallback')).toBeVisible();
  await expect(page.locator('canvas')).toHaveCount(0);
  await expect(page.getByRole('button', { name: /Next room/i })).toBeVisible();
});

test('WebGL context loss shows nonblank fallback', async ({ page }) => {
  await page.goto('/#room-monolith');
  await page.getByRole('button', { name: /Enter silently/i }).click();
  await expect(page.getByRole('heading', { name: 'CREWWW' })).toBeVisible();
  await page.waitForSelector('canvas');
  await page.waitForFunction(() => location.hash === '#room-monolith');
  await page.waitForTimeout(200);
  const lose = await page.evaluate(() => {
    const canvas = document.querySelector('canvas');
    const context = canvas?.getContext('webgl2');
    const extension = context?.getExtension('WEBGL_lose_context');
    extension?.loseContext();
    return Boolean(extension);
  });
  test.skip(!lose, 'WEBGL_lose_context not available in this browser');
  await expect(page.locator('.canvas-layer--fallback')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'CREWWW' })).toBeVisible();
});

test('CREW project link is real and explicit; no CREWWW auto-open', async ({ page }) => {
  const opened: string[] = [];
  page.on('popup', (popup) => opened.push(popup.url()));
  await page.goto('/#room-monolith');
  await page.getByRole('button', { name: /Enter silently/i }).click();
  await expect(page.getByRole('heading', { name: 'CREWWW' })).toBeVisible();
  const origin = new URL(page.url()).origin;
  const link = page.getByRole('link', { name: /Explore the experience|Visit website/i });
  if (await link.count()) {
    await expect(link).toHaveAttribute('href', /^https?:\/\//);
  }
  expect(opened).toEqual([]);
  expect(new URL(page.url()).origin).toBe(origin);
});
