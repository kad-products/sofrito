import type { Meta, StoryObj } from '@storybook/react-vite';
import Callout from './callout';

const meta: Meta<typeof Callout> = {
	component: Callout,
	parameters: {
		layout: 'centered',
	},
};

export default meta;

type Story = StoryObj<typeof Callout>;

export const DefaultCallout: Story = {
	args: {
		mode: 'DEFAULT',
		children: 'Your changes have been saved.',
	},
};

export const InfoCallout: Story = {
	args: {
		mode: 'INFO',
		children: 'This recipe requires at least 24 hours of marinating time.',
	},
};

export const WarnCallout: Story = {
	args: {
		mode: 'WARN',
		children: 'Ingredient quantities will be adjusted for the new serving size.',
	},
};

export const ErrorCallout: Story = {
	args: {
		mode: 'ERROR',
		children: 'Failed to save changes. Please try again.',
	},
};
