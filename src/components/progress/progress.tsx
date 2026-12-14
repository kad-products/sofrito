'use client';
import { Progress as RadixProgress } from 'radix-ui';
import styleClasses from './progress.module.css';

export type ProgressProps = {
	progressPcnt: number;
};

export default function Progress({ progressPcnt }: ProgressProps): React.ReactNode {
	return (
		<RadixProgress.Root className={styleClasses.kadProgressRoot} value={progressPcnt}>
			<RadixProgress.Indicator
				className={styleClasses.kadProgressIndicator}
				style={{ transform: `translateX(-${100 - progressPcnt}%)` }}
			/>
		</RadixProgress.Root>
	);
}
