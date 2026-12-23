'use client';
import { HamburgerMenuIcon } from '@radix-ui/react-icons';
import classnames from 'classnames';
import { DropdownMenu } from 'radix-ui';
import type { Permission } from '@/types';
import Link, { type LinkItem } from '../link/link';
import styleClasses from './pop-menu.module.css';

export type PopMenuProps = {
	items: LinkItem[];
	userPermissions: Permission[];
	icon?: React.ReactNode;
};

export default function PopMenu({ items, userPermissions, icon }: PopMenuProps): React.ReactNode {
	const permittedItems = items.filter(i => i.requiredPermission && userPermissions?.includes(i.requiredPermission));

	if (permittedItems.length === 0) return null;

	return (
		<DropdownMenu.Root>
			<DropdownMenu.Trigger asChild>
				<button type="button" className={classnames(styleClasses.popMenuTrigger, 'sofrito-pop-menu-trigger')} aria-label="Menu">
					{icon ?? <HamburgerMenuIcon />}
				</button>
			</DropdownMenu.Trigger>
			<DropdownMenu.Portal>
				<DropdownMenu.Content className={classnames(styleClasses.popMenuContent, 'sofrito-pop-menu-content')}>
					{permittedItems.map(a => (
						<DropdownMenu.Item key={a.href} className={classnames(styleClasses.popMenuItem, 'sofrito-pop-menu-item')} asChild>
							<Link userPermissions={userPermissions} {...a} />
						</DropdownMenu.Item>
					))}
				</DropdownMenu.Content>
			</DropdownMenu.Portal>
		</DropdownMenu.Root>
	);
}
