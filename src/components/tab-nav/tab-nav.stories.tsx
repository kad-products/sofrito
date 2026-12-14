import type { Meta, StoryObj } from '@storybook/react-vite';
import TabNav from '.';

const meta: Meta<typeof TabNav> = {
	component: TabNav,
	parameters: {
		layout: 'centered',
	},
};

export default meta;

type Story = StoryObj<typeof TabNav>;

const baseItems = [
	{ key: 'overview', href: '#', label: 'Overview' },
	{ key: 'settings', href: '#', label: 'Settings' },
	{ key: 'members', href: '#', label: 'Members' },
];

export const Default: Story = {
	args: {
		navItems: baseItems,
		currentNavItem: 'overview',
	},
};

export const MiddleActive: Story = {
	args: {
		navItems: baseItems,
		currentNavItem: 'settings',
	},
};

export const DefaultsToFirst: Story = {
	args: {
		navItems: baseItems,
	},
};

export const ManyItems: Story = {
	args: {
		navItems: [
			{ key: 'overview', href: '#', label: 'Overview' },
			{ key: 'settings', href: '#', label: 'Settings' },
			{ key: 'members', href: '#', label: 'Members' },
			{ key: 'billing', href: '#', label: 'Billing' },
			{ key: 'integrations', href: '#', label: 'Integrations' },
		],
		currentNavItem: 'billing',
	},
};
