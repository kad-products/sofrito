import type { Meta, StoryObj } from '@storybook/react-vite';
import Button from '../button/button';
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
			<Button label="Button inside ThemeProvider" />
		</ThemeProvider>
	),
};

export const BlueAccent: Story = {
	render: args => (
		<ThemeProvider {...args} accentColor="blue">
			<Button label="Blue accent" />
		</ThemeProvider>
	),
};

export const GreenAccent: Story = {
	render: args => (
		<ThemeProvider {...args} accentColor="green">
			<Button label="Green accent" />
		</ThemeProvider>
	),
};
