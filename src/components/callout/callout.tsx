'use client';
import { CrossCircledIcon, ExclamationTriangleIcon, InfoCircledIcon } from '@radix-ui/react-icons';
import { Callout as RadixCallout } from '@radix-ui/themes';

type Mode = {
	color: 'gray' | 'blue' | 'yellow' | 'red';
	icon: React.ReactNode;
};

const modesConfig: Record<string, Mode> = {
	DEFAULT: {
		color: 'gray',
		icon: <InfoCircledIcon />,
	},
	INFO: {
		color: 'blue',
		icon: <InfoCircledIcon />,
	},
	WARN: {
		color: 'yellow',
		icon: <ExclamationTriangleIcon />,
	},
	ERROR: {
		color: 'red',
		icon: <CrossCircledIcon />,
	},
};

type CalloutProps = {
	children: React.ReactNode;
	mode: 'DEFAULT' | 'INFO' | 'WARN' | 'ERROR';
	radixRootProps?: RadixCallout.RootProps;
	radixIconProps?: RadixCallout.IconProps;
	radixTextProps?: RadixCallout.TextProps;
};

export default function Callout({
	children,
	mode = 'DEFAULT',
	radixRootProps,
	radixIconProps,
	radixTextProps,
}: CalloutProps): React.ReactNode {
	const modeConfig = modesConfig[mode];

	return (
		<RadixCallout.Root {...radixRootProps} color={modeConfig.color}>
			<RadixCallout.Icon {...radixIconProps}>{modeConfig.icon}</RadixCallout.Icon>
			<RadixCallout.Text {...radixTextProps}>{children}</RadixCallout.Text>
		</RadixCallout.Root>
	);
}
