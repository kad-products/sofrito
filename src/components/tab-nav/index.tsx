import { TabNav as RadixTabNav } from '@radix-ui/themes';

export type TabNavItem = {
	key: string;
	href: string;
	label: string;
};
export type TabNavProps = {
	currentNavItem?: string;
	navItems: TabNavItem[];
};

export default function TabNav({ navItems, currentNavItem }: TabNavProps): React.ReactNode {
	return (
		<RadixTabNav.Root>
			{navItems.map(item => {
				return (
					<RadixTabNav.Link
						key={item.key}
						href={item.href}
						active={currentNavItem ? item.key === currentNavItem : item.key === navItems[0].key}
					>
						{item.label}
					</RadixTabNav.Link>
				);
			})}
		</RadixTabNav.Root>
	);
}
