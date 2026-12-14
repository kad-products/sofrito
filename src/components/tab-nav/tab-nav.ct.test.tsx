import { expect, test } from '@playwright/test';

const stories = ['Default', 'MiddleActive', 'DefaultsToFirst', 'ManyItems'] as const;

for (const name of stories) {
	test(name, async ({ mount }) => {
		const component = await mount(`components/tab-nav/tab-nav/${name}`);
		await expect(component).toHaveScreenshot();
	});
}
