'use client';
import { Theme, type ThemeProps } from '@radix-ui/themes';

export type ThemeProviderProps = ThemeProps;

export default function ThemeProvider({
	accentColor = 'blue',
	grayColor = 'sand',
	radius = 'large',
	scaling = '95%',
	...props
}: ThemeProviderProps): React.ReactNode {
	return <Theme accentColor={accentColor} grayColor={grayColor} radius={radius} scaling={scaling} {...props} />;
}
