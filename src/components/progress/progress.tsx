'use client';
import classnames from 'classnames';
import { Progress as RadixProgress } from 'radix-ui';
import styleClasses from './progress.module.css';

export type ProgressProps = {
	progressPcnt: number;
};

export default function Progress({ progressPcnt }: ProgressProps): React.ReactNode {
	return (
		<RadixProgress.Root className={classnames(styleClasses.progressRoot, 'sofrito-progress')} value={progressPcnt}>
			<RadixProgress.Indicator
				className={classnames(styleClasses.progressIndicator, 'sofrito-progress-indicator')}
				style={{ transform: `translateX(-${100 - progressPcnt}%)` }}
			/>
		</RadixProgress.Root>
	);
}
