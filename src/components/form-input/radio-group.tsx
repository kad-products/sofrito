'use client';
import classnames from 'classnames';
import { RadioGroup as RadixRadioGroup } from 'radix-ui';
import styleClasses from './radio-group.module.css';

export function RadioGroup({
	label,
	options,
	value,
	onChange,
}: {
	label: string;
	options: Array<{ value: string; label: string }>;
	value: string;
	onChange: (value: string) => void;
}): React.ReactNode {
	return (
		<RadixRadioGroup.Root
			className={classnames(styleClasses.radioGroupRoot, 'sofrito-radio-group')}
			value={value}
			aria-label={label}
			onValueChange={onChange}
		>
			{options.map(option => (
				<div style={{ display: 'flex', alignItems: 'center' }} key={option.value}>
					<RadixRadioGroup.Item
						className={classnames(styleClasses.radioGroupItem, 'sofrito-radio-group-item')}
						value={option.value}
						id={`r${option.value}`}
					>
						<RadixRadioGroup.Indicator
							className={classnames(styleClasses.radioGroupIndicator, 'sofrito-radio-group-indicator')}
						/>
					</RadixRadioGroup.Item>
					<label className={classnames(styleClasses.radioGroupLabel, 'sofrito-radio-group-label')} htmlFor={`r${option.value}`}>
						{option.label}
					</label>
				</div>
			))}
		</RadixRadioGroup.Root>
	);
}
