import type { Meta, StoryObj } from '@storybook/react-vite';
import Select from '.';

const meta: Meta<typeof Select> = {
	component: Select,
	parameters: {
		layout: 'centered',
	},
};

export default meta;

type Story = StoryObj<typeof Select>;

const fruitOptions = [
	{ value: 'apple', label: 'Apple' },
	{ value: 'banana', label: 'Banana' },
	{ value: 'orange', label: 'Orange' },
];

export const Default: Story = {
	args: {
		options: fruitOptions,
		selectedOption: 'banana',
		onChange: () => {},
	},
};

export const Placeholder: Story = {
	args: {
		options: fruitOptions,
		placeholder: 'Pick a fruit...',
		onChange: () => {},
	},
};

export const ManyOptions: Story = {
	args: {
		options: [
			{ value: 'apple', label: 'Apple' },
			{ value: 'banana', label: 'Banana' },
			{ value: 'cherry', label: 'Cherry' },
			{ value: 'date', label: 'Date' },
			{ value: 'elderberry', label: 'Elderberry' },
			{ value: 'fig', label: 'Fig' },
		],
		selectedOption: 'cherry',
		onChange: () => {},
	},
};
