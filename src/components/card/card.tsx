'use client';
import classnames from 'classnames';
import type React from 'react';
import type { Permission } from '@/types';
import Link, { type LinkItem } from '../link/link';
import styleClasses from './card.module.css';

export type CardProps = {
	// content props
	title: string;
	body?: string | React.ReactNode;
	children: React.ReactNode;
	// action props
	actions?: LinkItem[];
	userPermissions?: Permission[];
	// styling props
	className?: string;
	style?: React.CSSProperties;
};

export default function Card({ title, body, children, actions, userPermissions, className, style }: CardProps): React.ReactNode {
	const bodyContent = body ?? children;
	return (
		<div className={classnames(styleClasses.card, 'sofrito-card', className)} style={style}>
			<div className={classnames(styleClasses.cardTitle, 'sofrito-card-title')}>{title}</div>
			{bodyContent && <div className={classnames(styleClasses.cardBody, 'sofrito-card-body')}>{bodyContent}</div>}
			{actions && (
				<div className={classnames(styleClasses.cardActions, 'sofrito-card-actions')}>
					{actions?.map(a => (
						<Link key={a.href} userPermissions={userPermissions ?? []} {...a} />
					))}
				</div>
			)}
		</div>
	);
}
