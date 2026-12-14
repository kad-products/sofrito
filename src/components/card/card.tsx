'use client';
import type { Permission } from '@/types';
import Link, { type LinkItem } from '../link/link';
import styleClasses from './card.module.css';

export type CardProps = {
	title: string;
	body?: string | React.ReactNode;
	html?: string;
	actions?: LinkItem[];
	userPermissions?: Permission[];
};

export default function Card({ title, body, html, actions, userPermissions }: CardProps): React.ReactNode {
	return (
		<div className={styleClasses.kadCard}>
			<div className={styleClasses.kadCardTitle}>{title}</div>
			{body && <div className={styleClasses.kadCardBody}>{body}</div>}
			{/* biome-ignore lint/security/noDangerouslySetInnerHtml: content from markdown requires this */}
			{html && <div className={styleClasses.kadCardHtml} dangerouslySetInnerHTML={{ __html: html }} />}
			<div className={styleClasses.kadCardActions}>
				{actions?.map(a => (
					<Link key={a.href} userPermissions={userPermissions ?? []} {...a} />
				))}
			</div>
		</div>
	);
}
