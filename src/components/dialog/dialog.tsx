'use client';
import { Cross2Icon } from '@radix-ui/react-icons';
import classnames from 'classnames';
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
				<RadixDialog.Overlay className={classnames(styleClasses.dialogOverlay, 'sofrito-dialog-overlay')} />
				<RadixDialog.Content className={classnames(styleClasses.dialogContent, 'sofrito-dialog-content')}>
					<RadixDialog.Title className={classnames(styleClasses.dialogTitle, 'sofrito-dialog-title')}>{title}</RadixDialog.Title>
					{description && (
						<RadixDialog.Description className={classnames(styleClasses.dialogDescription, 'sofrito-dialog-description')}>
							{description}
						</RadixDialog.Description>
					)}
					{children}
					<RadixDialog.Close asChild>
						<button type="button" className={classnames(styleClasses.dialogClose, 'sofrito-dialog-close')} aria-label="Close">
							<Cross2Icon />
						</button>
					</RadixDialog.Close>
				</RadixDialog.Content>
			</RadixDialog.Portal>
		</RadixDialog.Root>
	);
}
