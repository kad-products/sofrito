'use client';
import { Cross2Icon, PlusIcon } from '@radix-ui/react-icons';
import classnames from 'classnames';
import styleClasses from './string-array.module.css';

export function StringArray({
	name,
	value,
	onBlur,
	onChange,
}: {
	name: string;
	value: string[];
	onBlur: () => void;
	onChange: (value: string[]) => void;
}): React.ReactNode {
	return (
		<div className={classnames(styleClasses.stringArray, 'sofrito-string-array')}>
			{value.map((item, idx) => (
				<div key={item} className={classnames(styleClasses.stringArrayRow, 'sofrito-string-array-row')}>
					<input
						type="text"
						name={`${name}[${idx}]`}
						value={item}
						onBlur={onBlur}
						onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
							const next = [...value];
							next[idx] = e.target.value;
							onChange(next);
						}}
					/>
					<button
						type="button"
						className={classnames(styleClasses.stringArrayRemove, 'sofrito-string-array-remove')}
						aria-label="Remove item"
						onClick={() => {
							onChange(value.filter((_, i) => i !== idx));
							onBlur();
						}}
					>
						<Cross2Icon />
					</button>
				</div>
			))}
			<button
				type="button"
				className={classnames(styleClasses.stringArrayAdd, 'sofrito-string-array-add')}
				onClick={() => onChange([...value, ''])}
			>
				<PlusIcon />
				Add
			</button>
		</div>
	);
}
