import { test, expect, openPage } from './support/site.mjs';

const links = { 'Try Task Proxy': 'https://www.taskproxy.com/', 'Get started with Task Proxy': 'https://www.taskproxy.com/getting-started' };

test('app-task-proxy links to Task Proxy and its getting started guide', async ({ page }) => {
    await openPage(page, '/tenets/continuous-automation');
    const promo = page.locator('app-task-proxy');
    await expect(promo).toHaveCount(1);
    for (const [label, href] of Object.entries(links)) {
        const link = promo.locator('webui-link', { hasText: label });
        await expect(link).toHaveAttribute('href', href);
        await expect(link).toHaveAttribute('target', '_blank');
    }
    await expect(promo).toContainText('desktop app from Stoic Dreams');
});

test('app-task-proxy shows the message for its page topic', async ({ page }) => {
    await openPage(page, '/tenets/continuous-automation');
    await expect(page.locator('app-task-proxy')).toContainText('keep each script on a project page');
});

test('app-task-proxy shows the default message for an unknown topic', async ({ page }) => {
    await openPage(page, '/tenets/continuous-automation');
    await page.locator('app-task-proxy').evaluate(el => el.setAttribute('topic', 'unknown'));
    await expect(page.locator('app-task-proxy')).toContainText('so everyone follows the same steps');
});

test('app-task-proxy changes its message when its topic changes', async ({ page }) => {
    await openPage(page, '/tenets/continuous-automation');
    await page.locator('app-task-proxy').evaluate(el => el.setAttribute('topic', 'learning'));
    await expect(page.locator('app-task-proxy')).toContainText('new teammates learn the steps by running them');
});
