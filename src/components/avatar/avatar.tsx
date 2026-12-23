'use client';
import { AvatarIcon } from '@radix-ui/react-icons';
import classNames from 'classnames';
import { Avatar as RadixAvatar } from 'radix-ui';
import styleClasses from './avatar.module.css';

export type User = {
	username: string;
	avatarUrl?: string;
};

export default function Avatar({ user, classNameRoot }: { user?: User; classNameRoot: string }): React.ReactNode {
	if (!user) {
		return (
			<RadixAvatar.Root className={classNames(styleClasses.avatarRoot, 'sofrito-avatar', classNameRoot)}>
				<AvatarIcon className={classNames(styleClasses.avatarNoUser, 'sofrito-avatar-no-user')} />
			</RadixAvatar.Root>
		);
	}
	return (
		<RadixAvatar.Root className={classNames(styleClasses.avatarRoot, 'sofrito-avatar', classNameRoot)}>
			{user.avatarUrl && (
				<RadixAvatar.Image
					className={classNames(styleClasses.avatarImage, 'sofrito-avatar-image')}
					src={user.avatarUrl}
					alt={user.username}
				/>
			)}
			<RadixAvatar.Fallback
				className={classNames(styleClasses.avatarFallback, 'sofrito-avatar-fallback')}
				delayMs={user.avatarUrl ? 600 : 0}
			>
				{user.username.charAt(0).toUpperCase()}
			</RadixAvatar.Fallback>
		</RadixAvatar.Root>
	);
}
