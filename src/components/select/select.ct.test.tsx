import { expect, test } from '@playwright/test';

const stories = ['Default', 'Placeholder', 'ManyOptions'] as const;

for (const name of stories) {
	test(name, async ({ mount }) => {
		const component = await mount(`components/select/select/${name}`);
		await expect(component).toHaveScreenshot();
	});
}
