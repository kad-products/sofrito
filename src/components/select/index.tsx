import { Select as RadixSelect } from '@radix-ui/themes';
import type * as React from 'react';

export default function Select({
	options,
	onChange,
	selectedOption,
	placeholder,
}: {
	options: Array<{ value: string; label: string }>;
	placeholder?: string;
	selectedOption?: string;
	onChange: (value: string) => void;
}): React.ReactNode {
	return (
		<RadixSelect.Root onValueChange={onChange} value={selectedOption}>
			<RadixSelect.Trigger className="sofrito-select-trigger" placeholder={placeholder} />
			<RadixSelect.Content className="sofrito-select-content">
				{options.map(option => (
					<RadixSelect.Item
						key={option.value as unknown as string}
						value={option.value as unknown as string}
						className="sofrito-select-item"
					>
						{option.label}
					</RadixSelect.Item>
				))}
			</RadixSelect.Content>
		</RadixSelect.Root>
	);
}
