import { DotsHorizontalIcon } from '@radix-ui/react-icons';
import type { Meta, StoryObj } from '@storybook/react-vite';
import PopMenu from './pop-menu';

const meta: Meta<typeof PopMenu> = {
	component: PopMenu,
	parameters: {
		layout: 'centered',
	},
};

export default meta;

type Story = StoryObj<typeof PopMenu>;

const allItems = [
	{ href: '/recipes/1', label: 'View', requiredPermission: '__controls:read' },
	{ href: '/recipes/1/edit', label: 'Edit', requiredPermission: 'recipes:update' },
	{ href: '/recipes/1/delete', label: 'Delete', requiredPermission: 'recipes:delete' },
];

export const Default: Story = {
	args: {
		items: allItems,
		userPermissions: ['__controls:read', 'recipes:update', 'recipes:delete'],
	},
};

export const PartialPermissions: Story = {
	args: {
		items: allItems,
		userPermissions: ['__controls:read'],
	},
};

export const CustomIcon: Story = {
	args: {
		items: allItems,
		userPermissions: ['__controls:read', 'recipes:update', 'recipes:delete'],
		icon: <DotsHorizontalIcon />,
	},
};

export const SingleItem: Story = {
	args: {
		items: [{ href: '/recipes/1', label: 'View Recipe', requiredPermission: '__controls:read' }],
		userPermissions: ['__controls:read'],
	},
};
