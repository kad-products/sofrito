import type { Preview } from '@storybook/react-vite';
import ThemeProvider from '../src/components/theme-provider/theme-provider';
import '@radix-ui/themes/styles.css';
import '../src/styles/global.css';

const preview: Preview = {
	parameters: {
		controls: {
			matchers: {
				color: /(background|color)$/i,
				date: /Date$/i,
			},
		},
	},
	decorators: [
		Story => (
			<ThemeProvider>
				<Story />
			</ThemeProvider>
		),
	],
};

export default preview;
