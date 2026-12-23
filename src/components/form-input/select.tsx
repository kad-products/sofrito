'use client';
import { ChevronDownIcon } from '@radix-ui/react-icons';
import classnames from 'classnames';
import { Select as RadixSelect } from 'radix-ui';
import styleClasses from './select.module.css';

export function Select({
	value,
	onChange,
	options,
	icon,
	placeholder = 'Select an option',
	...props
}: {
	value: string;
	onChange: (value: string) => void;
	options: Array<{ value: string; label: string }>;
	icon?: React.ReactNode;
	placeholder?: string;
} & React.ComponentPropsWithoutRef<typeof RadixSelect.Root>): React.ReactNode {
	return (
		<RadixSelect.Root {...props} onValueChange={onChange} value={value}>
			<RadixSelect.Trigger className={classnames(styleClasses.selectTrigger, 'sofrito-form-input-select-trigger')}>
				<RadixSelect.Value placeholder={placeholder} />
				<RadixSelect.Icon className={classnames(styleClasses.selectIcon, 'sofrito-form-input-select-icon')}>
					{icon ?? <ChevronDownIcon />}
				</RadixSelect.Icon>
			</RadixSelect.Trigger>
			<RadixSelect.Content className={classnames(styleClasses.selectContent, 'sofrito-form-input-select-content')}>
				<RadixSelect.Viewport className={classnames(styleClasses.selectViewport, 'sofrito-form-input-select-viewport')}>
					{options.map(option => (
						<RadixSelect.Item
							key={option.value}
							value={option.value}
							className={classnames(styleClasses.selectItem, 'sofrito-form-input-select-item')}
						>
							<RadixSelect.ItemText className={classnames(styleClasses.selectItemText, 'sofrito-form-input-select-item-text')}>
								{option.label}
							</RadixSelect.ItemText>
							<RadixSelect.ItemIndicator
								className={classnames(styleClasses.selectItemIndicator, 'sofrito-form-input-select-item-indicator')}
							/>
						</RadixSelect.Item>
					))}
				</RadixSelect.Viewport>
			</RadixSelect.Content>
		</RadixSelect.Root>
	);
}
