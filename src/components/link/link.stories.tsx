import type { Meta, StoryObj } from '@storybook/react-vite';
import Link from './link';

const meta: Meta<typeof Link> = {
	component: Link,
	parameters: {
		layout: 'centered',
	},
};

export default meta;

type Story = StoryObj<typeof Link>;

export const Visible: Story = {
	args: {
		href: '/recipes',
		label: 'View Recipes',
		requiredPermission: 'recipes:read',
		userPermissions: ['recipes:read'],
	},
};

export const ExternalLink: Story = {
	args: {
		href: 'https://example.com/seasonal-guide',
		label: 'Seasonal Ingredient Guide',
		requiredPermission: '__controls:read',
		userPermissions: ['__controls:read'],
		target: '_blank',
		rel: 'noopener noreferrer',
	},
};

export const JSXLabel: Story = {
	args: {
		href: '/ingredients',
		label: <strong>Browse Ingredients</strong>,
		requiredPermission: 'ingredients:read',
		userPermissions: ['ingredients:read'],
	},
};
