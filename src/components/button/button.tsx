'use client';
import type { JSX } from 'react';
import styleClasses from './button.module.css';

export type ButtonProps = {
	isSubmitting?: boolean;
	label?: JSX.Element | string;
} & React.ComponentPropsWithoutRef<'button'>;

export default function Button({ isSubmitting, label, children, ...other }: ButtonProps): React.ReactNode {
	return (
		<button type="submit" disabled={isSubmitting} {...other} className={styleClasses.kadButton}>
			{label ?? children}
		</button>
	);
}
