'use client';
import type { ButtonProps } from '@radix-ui/themes';
import type { Permission } from '@/types';
import type { LinkItem } from '../link/link';
import styleClasses from './table.module.css';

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
		<table className={styleClasses.kadTable}>
			<thead>
				<tr>
					{columns.map(c => (
						<th key={c.key}>{c.label}</th>
					))}
				</tr>
			</thead>
			<tbody>
				{data.map(d => (
					<tr key={d[rowIndex] as string}>
						{columns.map(c => {
							if (c.actions) {
								return (
									<td key={c.key} className={styleClasses.kadTableActions}>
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
									</td>
								);
							}
							return <td key={c.key}>{c.render ? c.render(String(d[c.key]), d) : String(d[c.key])}</td>;
						})}
					</tr>
				))}
			</tbody>
		</table>
	);
}
