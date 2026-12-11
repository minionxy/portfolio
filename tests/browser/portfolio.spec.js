import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const repos = [{ id: 1, name: 'StethAI', html_url: 'https://github.com/minionxy/StethAI', description: 'Smart stethoscope research prototype', language: 'Python', stargazers_count: 0, forks_count: 0, fork: false }];
test.beforeEach(async ({ page }) => {
  await page.route('https://api.github.com/**', route => route.fulfill({ json: route.request().url().includes('/repos?') ? repos : [{ created_at: new Date().toISOString() }] }));
});

for (const width of [320, 390, 768, 1024, 1440, 1920]) {
  test(`responsive layout and local assets at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto('./');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Building intelligent');
    for (const id of ['home', 'about', 'projects', 'skills', 'journey', 'github', 'contact']) {
      await page.locator(`#${id}`).scrollIntoViewIfNeeded();
      await page.waitForTimeout(700);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    }
    expect(await page.locator('img').evaluateAll(images => images.filter(image => !image.complete || image.naturalWidth === 0).map(image => image.src))).toEqual([]);
    expect(errors).toEqual([]);
    await page.evaluate(() => scrollTo(0, 0));
    await page.waitForTimeout(800);
    if ([390, 1440].includes(width)) await page.screenshot({ path: `test-results/portfolio-${width}.png`, fullPage: true });
  });
}

test('project filters, case-study deep links, and resume work', async ({ page, request }) => {
  await page.goto('./');
  await page.getByRole('button', { name: 'AI & ML' }).click();
  await expect(page.locator('.project-card')).toHaveCount(2);
  await page.getByRole('link', { name: 'View case study' }).first().click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Microorganism Detection System');
  await page.reload();
  await expect(page.getByRole('heading', { name: 'How the pieces connect.' })).toBeVisible();
  await page.getByRole('link', { name: 'All projects', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Ideas, brought to life.' })).toBeInViewport();
  await page.goto('./#/resume');
  await expect(page.getByTitle('Gautham Krishna R. resume PDF')).toBeVisible();
  const pdf = await request.get('gauthamresume.pdf');
  expect(pdf.status()).toBe(200);
  expect(pdf.headers()['content-type']).toContain('application/pdf');
});

for (const width of [320, 768, 1440]) {
  test(`report-based case studies open from cards and fit at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const cases = [
      { slug: 'microorganism-detection', title: 'Microorganism Detection System', module: 'Email reporting', detail: 'EmailLog records reference detections', result: '>92%' },
      { slug: 'steth-ai', title: 'Steth.AI', module: 'Doctor review and feedback', detail: 'March 2026', result: '20 / 20' },
      { slug: 'pure-harvest', title: 'Pure Harvest', module: 'Farmer workspace', detail: 'Separate catalogs, connected orders.' },
      { slug: 'department-fest', title: 'Department Fest Management', module: 'Result publishing', detail: 'Coding Duo, Neon Football, Social Network, and Zapped' },
    ];
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    for (const item of cases) {
      await page.goto('./#/#projects');
      await page.locator('.project-card').getByRole('link', { name: item.title, exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`/projects/${item.slug}$`));
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(item.title);
      await expect(page.locator('.case-study')).toContainText(item.detail);
      await expect(page.locator('.case-module')).toHaveCount(4);
      await expect(page.getByRole('heading', { name: item.module, exact: true })).toHaveCount(1);
      if (item.result) await expect(page.locator('.case-metrics')).toContainText(item.result);
      else await expect(page.locator('.case-metrics')).toHaveCount(0);
      for (const selector of ['.case-facts', '.architecture-section', '.case-module-grid', '.case-results', '.case-source']) {
        await page.locator(selector).scrollIntoViewIfNeeded();
        await page.waitForTimeout(300);
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
        if (width === 1440 && ['.case-module-grid', '.case-results'].includes(selector)) {
          const result = await new AxeBuilder({ page }).include(selector).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
          expect(result.violations.map(v => ({ id: v.id, targets: v.nodes.map(n => n.target) }))).toEqual([]);
        }
      }
      await expect(page.getByRole('heading', { name: 'Where it can go next.' })).toBeVisible();
      expect(await page.locator('.case-screenshot img').evaluate(img => img.complete && img.naturalWidth > 0)).toBe(true);
      if (item.slug === 'steth-ai' && [320, 1440].includes(width)) {
        await page.locator('.case-module-grid').scrollIntoViewIfNeeded();
        await page.waitForTimeout(300);
        await page.screenshot({ path: `test-results/case-study-${width}.png` });
      }
      await page.reload();
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(item.title);
      await page.locator('.next-project a').click();
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(cases[(cases.indexOf(item) + 1) % cases.length].title);
    }
    expect(errors).toEqual([]);
  });
}

test('mobile menu is keyboard accessible and closes on selection', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./');
  await page.getByRole('button', { name: 'Open navigation' }).click();
  await page.getByRole('navigation').getByRole('link', { name: 'Skills', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Open navigation' })).toHaveAttribute('aria-expanded', 'false');
  await expect(page.getByRole('heading', { name: 'My technical toolkit.' })).toBeInViewport();
  await page.getByRole('button', { name: 'Open navigation' }).click();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Open navigation' })).toBeFocused();
});

test('contact validates accessibly and confirms an accepted Formspree submission', async ({ page }) => {
  let submitted;
  await page.route('https://formspree.io/f/xjyrykzb', route => { submitted = route.request().postDataJSON(); return route.fulfill({ status: 200, json: { ok: true } }); });
  await page.goto('./#/#contact');
  await page.getByRole('button', { name: 'Send message' }).click();
  await expect(page.getByLabel('Your name', { exact: true })).toBeFocused();
  await expect(page.getByText('Please enter a valid email address.')).toBeVisible();
  await page.getByLabel('Your name', { exact: true }).fill('Test visitor');
  await page.getByLabel('Email address', { exact: true }).fill('visitor@example.org');
  await page.getByLabel('Your message', { exact: true }).fill('I would like to discuss a software project.');
  await page.getByRole('button', { name: 'Send message' }).click();
  await expect(page.getByText('Your message was sent successfully.', { exact: false })).toBeVisible();
  expect(submitted.email).toBe('visitor@example.org');
  await expect(page.getByLabel('Your message', { exact: true })).toHaveValue('');
});

test('contact service errors preserve the message for retry', async ({ page }) => {
  await page.route('https://formspree.io/f/xjyrykzb', route => route.fulfill({ status: 500, json: { error: 'Unavailable' } }));
  await page.goto('./#/#contact');
  await page.getByLabel('Your name', { exact: true }).fill('Test visitor');
  await page.getByLabel('Email address', { exact: true }).fill('visitor@example.org');
  await page.getByLabel('Your message', { exact: true }).fill('Please preserve this message if sending fails.');
  await page.getByRole('button', { name: 'Send message' }).click();
  await expect(page.getByText('Your message could not be sent.', { exact: false })).toBeVisible();
  await expect(page.getByLabel('Your message', { exact: true })).toHaveValue('Please preserve this message if sending fails.');
});

test('GitHub failures show retry and keep the portfolio usable', async ({ page }) => {
  await page.route('https://api.github.com/**', route => route.fulfill({ status: 403, json: { message: 'Rate limit exceeded' } }));
  await page.goto('./');
  await page.locator('#github').scrollIntoViewIfNeeded();
  await expect(page.getByText('GitHub activity is temporarily unavailable.', { exact: false })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Try again' })).toBeVisible();
  await page.route('https://api.github.com/**', route => route.fulfill({ json: route.request().url().includes('/repos?') ? repos : [] }));
  await page.getByRole('button', { name: 'Try again' }).click();
  await expect(page.locator('.repo-card')).toHaveCount(1);
});

for (const width of [390, 1440]) {
  test(`cards pop into the viewport without hovering and replay at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto('./');
    await page.mouse.move(0, 0);
    async function checkPop(selector) {
      // A neighboring section can already be visible on a tall desktop viewport.
      // Start outside the viewport so this check observes a fresh entrance.
      await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
      await expect.poll(() => page.locator(selector).first().evaluate(el => Number(getComputedStyle(el).opacity))).toBeLessThan(0.01);
      const frames = await page.evaluate(async selector => {
        const card = document.querySelector(selector);
        scrollTo({ top: card.getBoundingClientRect().top + scrollY - 220, behavior: 'instant' });
        const frames = [];
        const start = performance.now();
        while (performance.now() - start < 1000) {
          await new Promise(requestAnimationFrame);
          const style = getComputedStyle(card);
          const matrix = new DOMMatrixReadOnly(style.transform);
          frames.push({ opacity: Number(style.opacity), scale: matrix.a, y: matrix.f });
        }
        return frames;
      }, selector);
      expect(frames.some(frame => frame.opacity > 0 && frame.scale < 0.98 && frame.y > 5), selector).toBe(true);
      expect(frames.at(-1).scale).toBeCloseTo(1, 2);
      expect(frames.at(-1).y).toBeCloseTo(0, 1);
      expect(frames.at(-1).opacity).toBe(1);
    }
    for (const selector of ['.interest-card', '.project-grid > div', '.skill-card', '.certificate', '.repo-card', '.contact-form']) {
      await checkPop(selector);
    }
    await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
    await expect.poll(() => page.locator('.skill-card').first().evaluate(el => Number(getComputedStyle(el).opacity))).toBe(0);
    await checkPop('.skill-card');
    await page.goto('./#/projects/steth-ai');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Steth.AI');
    await checkPop('.case-module');
  });
}

test('desktop accessibility and reduced-motion content', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('./');
  for (const id of ['home', 'about', 'projects', 'skills', 'journey', 'github', 'contact']) {
    await page.locator(`#${id}`).scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    const result = await new AxeBuilder({ page }).include(`#${id}`).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    expect(result.violations.map(v => ({ id: v.id, targets: v.nodes.map(n => n.target) }))).toEqual([]);
    const movingCards = await page.locator(`#${id} .interest-card, #${id} .skill-card, #${id} .project-grid > div, #${id} .contact-form`).evaluateAll(cards => cards.filter(card => {
      const matrix = new DOMMatrixReadOnly(getComputedStyle(card).transform);
      return matrix.a !== 1 || matrix.f !== 0;
    }).length);
    expect(movingCards).toBe(0);
  }
});
