'use client';
import type { Permission } from '@/types';

export type LinkItem = React.ComponentPropsWithoutRef<'a'> & {
	label: React.ReactNode;
	requiredPermission?: Permission;
};

export type LinkProps = LinkItem & {
	userPermissions: Permission[];
};

export default function Link({ label, requiredPermission, userPermissions, ...other }: LinkProps): React.ReactNode {
	if (requiredPermission && !userPermissions?.includes(requiredPermission)) {
		return null;
	}
	return <a {...other}>{label}</a>;
}
