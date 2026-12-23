import { test, expect, openPage } from './support/site.mjs';

const links = { 'Try Task Story': 'https://www.taskstory.com/', 'How Task Story supports CASE': 'https://www.taskstory.com/continuous-agile-software-engineering' };

test('app-task-story links to Task Story and its CASE guide', async ({ page }) => {
    await openPage(page, '/');
    const promo = page.locator('app-task-story');
    await expect(promo).toHaveCount(1);
    for (const [label, href] of Object.entries(links)) {
        const link = promo.locator('webui-link', { hasText: label });
        await expect(link).toHaveAttribute('href', href);
        await expect(link).toHaveAttribute('target', '_blank');
    }
    await expect(promo).toContainText('author of the CASE book');
    await expect(promo).toContainText('ends as a read-only story');
});

test('app-task-story shows the message for its page topic', async ({ page }) => {
    await openPage(page, '/tenets/continuous-planning');
    await expect(page.locator('app-task-story')).toContainText('tasks are added only to the solution the team chooses');
});

test('app-task-story shows the default message for an unknown topic', async ({ page }) => {
    await openPage(page, '/');
    await page.locator('app-task-story').evaluate(el => el.setAttribute('topic', 'unknown'));
    await expect(page.locator('app-task-story')).toContainText('ends as a read-only story');
});

test('app-task-story changes its message when its topic changes', async ({ page }) => {
    await openPage(page, '/');
    await page.locator('app-task-story').evaluate(el => el.setAttribute('topic', 'delivery'));
    await expect(page.locator('app-task-story')).toContainText('published as a story once every solution and task is Done or Cancelled');
});

test('app-task-story links to a guide on its topic, and to none without one', async ({ page }) => {
    await openPage(page, '/');
    const promo = page.locator('app-task-story');
    const guide = promo.locator('webui-link', { hasText: 'Guide:' });
    await expect(promo.locator('webui-link', { hasText: 'Try Task Story' })).toHaveCount(1);
    await expect(guide).toHaveCount(0);
    const guides = {
        planning: 'problem-statement-template', problem: 'problem-statement-template',
        iterations: 'agile-without-sprints', delivery: 'record-rejected-solutions',
    };
    for (const [topic, path] of Object.entries(guides)) {
        await promo.evaluate((el, value) => el.setAttribute('topic', value), topic);
        await expect(guide).toHaveAttribute('href', `https://www.taskstory.com/guides/${path}`);
    }
    await promo.evaluate(el => el.setAttribute('topic', 'collaboration'));
    await expect(guide).toHaveCount(0);
});
