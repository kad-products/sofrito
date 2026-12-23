'use client';
import { type ButtonProps, Table as RadixTable } from '@radix-ui/themes';
import type { Permission } from '@/types';
import type { LinkItem } from '../link/link';

export type TableAction =
	| ({
			actionKey: string;
			type: 'link';
			hrefProp?: string;
			requiredPermission?: Permission;
	  } & Omit<LinkItem, 'href'>)
	| ({
			actionKey: string;
			type: 'button';
			label: React.ReactNode;
			requiredPermission?: Permission;
			handler?: (id: string, row: Record<string, unknown>) => void;
	  } & ButtonProps);

export type TableColumn = {
	key: string;
	label: string;
	render?: (val: string, row: Record<string, unknown>) => React.ReactNode;
	actions?: TableAction[];
};

export default function Table<T extends Record<string, unknown>>({
	columns,
	data,
	rowIndex = 'id',
	userPermissions,
}: {
	columns: TableColumn[];
	data: T[];
	rowIndex?: keyof T;
	userPermissions: Permission[];
}): React.ReactNode {
	return (
		<RadixTable.Root>
			<RadixTable.Header>
				<RadixTable.Row>
					{columns.map(c => (
						<RadixTable.ColumnHeaderCell key={c.key}>{c.label}</RadixTable.ColumnHeaderCell>
					))}
				</RadixTable.Row>
			</RadixTable.Header>
			<RadixTable.Body>
				{data.map(d => (
					<RadixTable.Row key={d[rowIndex] as string}>
						{columns.map(c => {
							if (c.actions) {
								return (
									<RadixTable.Cell key={c.key}>
										{c.actions.map(a => {
											if (a.requiredPermission && !userPermissions.includes(a.requiredPermission)) {
												return null;
											}
											if (a.type === 'link') {
												const href = String(d[a.hrefProp ?? 'link']);
												return (
													<a key={href} href={href}>
														{a.label}
													</a>
												);
											}
											return (
												<button
													key={a.key}
													type="button"
													onClick={(): void => {
														a.handler?.(String(d[c.key]), d);
													}}
												>
													{a.label}
												</button>
											);
										})}
									</RadixTable.Cell>
								);
							}
							return <RadixTable.Cell key={c.key}>{c.render ? c.render(String(d[c.key]), d) : String(d[c.key])}</RadixTable.Cell>;
						})}
					</RadixTable.Row>
				))}
			</RadixTable.Body>
		</RadixTable.Root>
	);
}
