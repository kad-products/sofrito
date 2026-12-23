'use client';
import classnames from 'classnames';
import styleClasses from './pagination.module.css';

export type PaginationProps = {
	currentPage: number;
	totalCount: number;
	perPage: number;
	href: string;
};

export default function Pagination({ currentPage, totalCount, perPage, href }: PaginationProps): React.ReactNode {
	const pages = Math.ceil(totalCount / perPage);
	if (pages === 1) {
		return null;
	}
	const links = Array.from(Array(pages)).map((_, idx) => idx + 1);
	return (
		<div className={classnames(styleClasses.pagination, 'sofrito-pagination')}>
			{links.map(pgNum => {
				if (pgNum === currentPage) {
					return <span key={pgNum}>{pgNum}</span>;
				}
				return (
					<a key={pgNum} href={`${href}?page=${pgNum}`}>
						{pgNum}
					</a>
				);
			})}
		</div>
	);
}
