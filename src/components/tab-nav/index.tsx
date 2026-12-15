import { TabNav as RadixTabNav } from '@radix-ui/themes';

export type TabNavItem = {
	key: string;
	href: string;
	label: string;
	asChild?: boolean;
};
export type TabNavProps = RadixTabNav.RootProps & {
	currentNavItem?: string;
	navItems: TabNavItem[];
};

export default function TabNav({ navItems, currentNavItem, ...rootProps }: TabNavProps): React.ReactNode {
	return (
		<RadixTabNav.Root {...rootProps}>
			{navItems.map(item => {
				return (
					<RadixTabNav.Link
						key={item.key}
						href={item.href}
						active={currentNavItem ? item.key === currentNavItem : item.key === navItems[0].key}
						asChild={item.asChild}
					>
						{item.label}
					</RadixTabNav.Link>
				);
			})}
		</RadixTabNav.Root>
	);
}
