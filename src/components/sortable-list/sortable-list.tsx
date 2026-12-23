'use client';
import { closestCenter, DndContext, type DragEndEvent } from '@dnd-kit/core';
import { arrayMove, SortableContext, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { DragHandleDots2Icon } from '@radix-ui/react-icons';
import classnames from 'classnames';
import styleClasses from './sortable-list.module.css';

export default function SortableList<T extends { id: string }>({
	items,
	renderItem,
	onChange,
	itemClassName,
	dragHandleIcon,
}: {
	items: T[];
	renderItem: (item: T) => React.ReactNode;
	onChange: (items: T[]) => void;
	itemClassName?: string;
	dragHandleIcon?: React.ReactNode;
}): React.ReactNode {
	function handleDragEnd(event: DragEndEvent): void {
		const { active, over } = event;
		if (over && active.id !== over.id) {
			const oldIndex = items.findIndex(i => i.id === active.id);
			const newIndex = items.findIndex(i => i.id === over.id);
			onChange(arrayMove(items, oldIndex, newIndex));
		}
	}

	return (
		<DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
			<SortableContext items={items.map(i => i.id)} strategy={verticalListSortingStrategy}>
				<div className={classnames(styleClasses.sortableList, 'sofrito-sortable-list')}>
					{items.map(item => (
						<SortableItem key={item.id} id={item.id} itemClassName={itemClassName} dragHandleIcon={dragHandleIcon}>
							{renderItem(item)}
						</SortableItem>
					))}
				</div>
			</SortableContext>
		</DndContext>
	);
}

function SortableItem({
	id,
	children,
	itemClassName,
	dragHandleIcon,
}: {
	id: string;
	children: React.ReactNode;
	itemClassName?: string;
	dragHandleIcon?: React.ReactNode;
}): React.ReactNode {
	const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id });

	const style: React.CSSProperties = {
		transform: CSS.Transform.toString(transform),
		transition,
	};

	return (
		<div
			ref={setNodeRef}
			style={style}
			className={classnames(
				styleClasses.sortableItem,
				'sofrito-sortable-item',
				isDragging && styleClasses.sortableItemDragging,
				isDragging && 'sofrito-sortable-item-dragging',
				itemClassName,
			)}
		>
			<button
				type="button"
				className={classnames(styleClasses.sortableHandle, 'sofrito-sortable-handle')}
				aria-label="Drag to reorder"
				{...listeners}
				{...attributes}
			>
				{dragHandleIcon ?? <DragHandleDots2Icon />}
			</button>
			<div className={classnames(styleClasses.sortableContent, 'sofrito-sortable-content')}>{children}</div>
		</div>
	);
}
