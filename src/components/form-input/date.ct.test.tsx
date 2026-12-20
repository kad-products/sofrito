import { expect, test } from '@playwright/test';

const stories = ['Empty', 'WithValue'] as const;

for (const name of stories) {
	test(name, async ({ mount, page }) => {
		await page.clock.setFixedTime(new Date('2026-12-15'));
		const component = await mount(`components/form-input/date/${name}`);
		// Empty renders a browser-native date placeholder that shows today's date
		// in WebKit — allow a small pixel tolerance to accommodate this.
		await expect(component).toHaveScreenshot(name === 'Empty' ? { maxDiffPixelRatio: 0.02 } : {});
	});
}
