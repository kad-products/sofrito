'use client';
import { HamburgerMenuIcon } from '@radix-ui/react-icons';
import { DropdownMenu } from 'radix-ui';
import type { Permission } from '@/types';
import Link, { type LinkItem } from '../link/link';
import styleClasses from './pop-menu.module.css';

export type PopMenuProps = {
	items: LinkItem[];
	userPermissions: Permission[];
};

export default function PopMenu({ items, userPermissions }: PopMenuProps): React.ReactNode {
	const permittedItems = items.filter(i => i.requiredPermission && userPermissions?.includes(i.requiredPermission));

	if (permittedItems.length === 0) return null;

	return (
		<DropdownMenu.Root>
			<DropdownMenu.Trigger asChild>
				<button type="button" className={styleClasses.kadPopMenuTrigger} aria-label="Menu">
					<HamburgerMenuIcon />
				</button>
			</DropdownMenu.Trigger>
			<DropdownMenu.Portal>
				<DropdownMenu.Content className={styleClasses.kadPopMenuContent}>
					{permittedItems.map(a => (
						<DropdownMenu.Item key={a.href} className={styleClasses.kadPopMenuItem} asChild>
							<Link userPermissions={userPermissions} {...a} />
						</DropdownMenu.Item>
					))}
				</DropdownMenu.Content>
			</DropdownMenu.Portal>
		</DropdownMenu.Root>
	);
}
