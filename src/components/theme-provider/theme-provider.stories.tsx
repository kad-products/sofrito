import { Button } from '@radix-ui/themes';
import type { Meta, StoryObj } from '@storybook/react-vite';
import ThemeProvider from './theme-provider';

const meta: Meta<typeof ThemeProvider> = {
	component: ThemeProvider,
	parameters: {
		layout: 'centered',
	},
};

export default meta;

type Story = StoryObj<typeof ThemeProvider>;

export const Default: Story = {
	render: args => (
		<ThemeProvider {...args}>
			<Button>Button inside ThemeProvider</Button>
		</ThemeProvider>
	),
};

export const BlueAccent: Story = {
	render: args => (
		<ThemeProvider {...args} accentColor="blue">
			<Button>Blue accent</Button>
		</ThemeProvider>
	),
};

export const GreenAccent: Story = {
	render: args => (
		<ThemeProvider {...args} accentColor="green">
			<Button>Green accent</Button>
		</ThemeProvider>
	),
};
