import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { z } from 'zod';
import {
  expect,
  loadDemoData,
  prepare,
  shootAll,
  test,
  type Locale,
  type Locator,
  type Page,
} from '../../../shared/capture';

const SETUP_TIMEOUT_MS = 30_000;
const MATCHING_TIMEOUT_MS = 90_000;
const STABLE_LAYOUT_POLL_MS = 300;
const ZOOM_ATTEMPT_MS = 2_000;
const ZOOM_HOLD_MS = 1_000;
const REMOVED_SEGMENT_PATH = '/segments/removed';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../../../../..');
const messagesSchema = z.record(z.string(), z.unknown());

const message = (locale: Locale, key: string): string | undefined => {
  const file = resolve(repoRoot, 'packages/i18n/messages', `${locale}.json`);
  const parsed = messagesSchema.safeParse(JSON.parse(readFileSync(file, 'utf8')));
  if (!parsed.success) return undefined;
  const value = parsed.data[key];
  if (typeof value !== 'string') return undefined;
  return value;
};

const requiredMessage = (locale: Locale, key: string): string => {
  const value = message(locale, key);
  if (value === undefined) throw new Error(`message "${key}" is not a plain string`);
  return value;
};

const segmentsPresent = message('en', 'ui_segment_save_as') !== undefined;

const settledBox = async (locator: Locator) => {
  await expect(locator).toBeVisible({ timeout: SETUP_TIMEOUT_MS });
  let previous = '';
  await expect
    .poll(
      async () => {
        await locator.evaluate((element) => element.scrollIntoView({ block: 'center' }));
        const current = JSON.stringify(await locator.boundingBox());
        const settled = current === previous;
        previous = current;
        return settled;
      },
      { intervals: [STABLE_LAYOUT_POLL_MS] },
    )
    .toBe(true);
  const box = await locator.boundingBox();
  if (box === null) throw new Error('heart rate chart missing');
  return box;
};

const zoomHeartRateChart = async ({ page, locale }: { page: Page; locale: Locale }) => {
  const chart = page
    .getByRole('region', { name: requiredMessage(locale, 'ui_chart_title_hr') })
    .locator('.recharts-surface');
  const resetChip = page.getByTestId('zoom-reset-chip');
  await expect(async () => {
    const box = await settledBox(chart);
    await page.mouse.move(box.x + box.width * 0.3, box.y + box.height / 2);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width * 0.5, box.y + box.height / 2, { steps: 5 });
    await page.mouse.up();
    await expect(resetChip).toBeAttached({ timeout: ZOOM_ATTEMPT_MS });
    await page.waitForTimeout(ZOOM_HOLD_MS);
    await expect(resetChip).toBeAttached({ timeout: ZOOM_ATTEMPT_MS });
  }).toPass({ timeout: SETUP_TIMEOUT_MS });
};

const openRunningSession = async (page: Page) => {
  await page.goto('/sessions');
  await page
    .getByTestId('session-item')
    .filter({ hasText: /run/i })
    .first()
    .click({ timeout: SETUP_TIMEOUT_MS });
  await page.waitForURL(/\/sessions\/.+/);
  return new URL(page.url()).pathname;
};

const saveSegmentFromZoom = async (page: Page) => {
  if (!segmentsPresent) return REMOVED_SEGMENT_PATH;
  await zoomHeartRateChart({ page, locale: 'en' });
  await page.getByRole('button', { name: requiredMessage('en', 'ui_segment_save_as') }).click();
  await expect(
    page.getByRole('textbox', { name: requiredMessage('en', 'ui_segment_name_label') }),
  ).not.toHaveValue('');
  await page.getByRole('button', { name: requiredMessage('en', 'ui_btn_save'), exact: true }).click();
  await page.waitForURL(/\/segments\//);
  return new URL(page.url()).pathname;
};

const demoWithSegment = async (page: Page) => {
  await prepare(page, 'en');
  await loadDemoData(page);
  const sessionPath = await openRunningSession(page);
  const segmentPath = await saveSegmentFromZoom(page);
  return { sessionPath, segmentPath };
};

const openSessionActions = async ({ page, locale }: { page: Page; locale: Locale }) => {
  await page
    .getByRole('button', { name: requiredMessage(locale, 'ui_session_actions') })
    .click({ timeout: SETUP_TIMEOUT_MS });
  await expect(page.getByRole('menuitem').first()).toBeVisible();
};

test('dashboard', async ({ page }) => {
  await demoWithSegment(page);
  await shootAll(page, 'dashboard', async (p) => {
    await p.goto('/');
  });
  await shootAll(page, 'dashboard-segments-tab', async (p) => {
    await p.goto('/?tab=segments');
    if (segmentsPresent) {
      await expect(p.getByTestId('segment-item').first()).toBeVisible({
        timeout: MATCHING_TIMEOUT_MS,
      });
    }
  });
});

test('session summary card', async ({ page }) => {
  const setup = await demoWithSegment(page);
  await shootAll(page, 'session-summary', async (p) => {
    await p.goto(setup.sessionPath);
    const summary = p.getByTestId('session-summary');
    await expect(summary).toBeVisible({ timeout: SETUP_TIMEOUT_MS });
    if (segmentsPresent) {
      await expect(p.getByTestId('segments-row')).toBeVisible({ timeout: MATCHING_TIMEOUT_MS });
    }
    await summary.scrollIntoViewIfNeeded();
  });
});

test('session charts zoomed', async ({ page }) => {
  await prepare(page, 'en');
  await loadDemoData(page);
  const sessionPath = await openRunningSession(page);
  await shootAll(page, 'session-charts-zoomed', async (p, shot) => {
    await p.goto(sessionPath);
    await zoomHeartRateChart({ page: p, locale: shot.locale });
  });
});

test('session actions menu', async ({ page }) => {
  const setup = await demoWithSegment(page);
  await shootAll(page, 'session-actions-menu', async (p, shot) => {
    await p.goto(setup.sessionPath);
    await openSessionActions({ page: p, locale: shot.locale });
  });
});

test('delete session dialog', async ({ page }) => {
  const setup = await demoWithSegment(page);
  await shootAll(page, 'delete-session-dialog', async (p, shot) => {
    await p.goto(setup.sessionPath);
    await openSessionActions({ page: p, locale: shot.locale });
    await p
      .getByRole('menuitem', { name: requiredMessage(shot.locale, 'ui_btn_delete') })
      .click();
    await expect(
      p.getByRole('dialog', { name: requiredMessage(shot.locale, 'ui_session_delete_title') }),
    ).toBeVisible();
  });
});

test('segment detail page', async ({ page }) => {
  const setup = await demoWithSegment(page);
  await shootAll(page, 'segment-page', async (p) => {
    await p.goto(setup.segmentPath);
    if (segmentsPresent) {
      await expect(p.getByTestId('pass-strip')).toBeVisible({ timeout: MATCHING_TIMEOUT_MS });
    }
  });
});
