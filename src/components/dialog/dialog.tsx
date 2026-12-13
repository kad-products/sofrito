'use client';
import { Cross2Icon } from '@radix-ui/react-icons';
import { Dialog as RadixDialog } from 'radix-ui';
import styleClasses from './dialog.module.css';

export type DialogProps = {
	trigger: React.ReactNode;
	title: string;
	description?: string;
	children: React.ReactNode;
};

export default function Dialog({ trigger, title, description, children }: DialogProps): React.ReactNode {
	return (
		<RadixDialog.Root>
			<RadixDialog.Trigger asChild>{trigger}</RadixDialog.Trigger>
			<RadixDialog.Portal>
				<RadixDialog.Overlay className={styleClasses.kadDialogOverlay} />
				<RadixDialog.Content className={styleClasses.kadDialogContent}>
					<RadixDialog.Title className={styleClasses.kadDialogTitle}>{title}</RadixDialog.Title>
					{description && (
						<RadixDialog.Description className={styleClasses.kadDialogDescription}>{description}</RadixDialog.Description>
					)}
					{children}
					<RadixDialog.Close asChild>
						<button type="button" className={styleClasses.kadDialogClose} aria-label="Close">
							<Cross2Icon />
						</button>
					</RadixDialog.Close>
				</RadixDialog.Content>
			</RadixDialog.Portal>
		</RadixDialog.Root>
	);
}
