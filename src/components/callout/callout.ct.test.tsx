import { expect, test } from '@playwright/test';

const stories = ['DefaultCallout', 'InfoCallout', 'WarnCallout', 'ErrorCallout'] as const;

for (const name of stories) {
	test(name, async ({ mount }) => {
		const component = await mount(`components/callout/callout/${name}`);
		await expect(component).toHaveScreenshot();
	});
}
