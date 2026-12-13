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
			<RadixAvatar.Root className={classNames(styleClasses.kadAvatarRoot, classNameRoot)}>
				<AvatarIcon className={styleClasses.kadAvatarNoUser} />
			</RadixAvatar.Root>
		);
	}
	return (
		<RadixAvatar.Root className={classNames(styleClasses.kadAvatarRoot, classNameRoot)}>
			{user.avatarUrl && <RadixAvatar.Image className={styleClasses.kadAvatarImage} src={user.avatarUrl} alt={user.username} />}
			<RadixAvatar.Fallback className={styleClasses.kadAvatarFallback} delayMs={user.avatarUrl ? 600 : 0}>
				{user.username.charAt(0).toUpperCase()}
			</RadixAvatar.Fallback>
		</RadixAvatar.Root>
	);
}
