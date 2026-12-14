'use client';
import type { Permission } from '@/types';
import styleClasses from './table.module.css';

export type TableAction =
	| {
			type: 'link';
			label: string;
			hrefProp?: string;
			requiredPermission?: Permission;
	  }
	| {
			type: 'button';
			label: string;
			requiredPermission?: Permission;
			handler?: (id: string, row: Record<string, unknown>) => void;
	  };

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
													key={a.label}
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
