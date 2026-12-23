'use client';
import classnames from 'classnames';
import { Switch as RadixSwitch } from 'radix-ui';
import styleClasses from './switch.module.css';

export function Switch({ checked, onChange }: { checked: boolean; onChange: (checked: boolean) => void }): React.ReactNode {
	return (
		<RadixSwitch.Root
			checked={checked}
			onCheckedChange={onChange}
			className={classnames(styleClasses.switchRoot, 'sofrito-switch')}
		>
			<RadixSwitch.Thumb className={classnames(styleClasses.switchThumb, 'sofrito-switch-thumb')} />
		</RadixSwitch.Root>
	);
}
