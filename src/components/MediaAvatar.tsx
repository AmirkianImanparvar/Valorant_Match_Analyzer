import { useEffect, useState } from 'react';
import { getAgentVisual, getMapImage } from '../utils/assets';

interface MediaAvatarProps {
  name: string;
  kind: 'agent' | 'map';
  variant?: 'icon' | 'portrait';
  sizeClass?: string;
  roundedClass?: string;
}

export function MediaAvatar({
  name,
  kind,
  variant = 'icon',
  sizeClass = 'h-8 w-8',
  roundedClass = 'rounded-lg',
}: MediaAvatarProps) {
  const [failed, setFailed] = useState(false);

  const agentMeta = kind === 'agent' ? getAgentVisual(name) : undefined;
  const src =
    kind === 'agent'
      ? variant === 'portrait'
        ? agentMeta?.portrait
        : agentMeta?.icon
      : getMapImage(name);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  const fallbackTone =
    agentMeta?.toneClass ??
    'bg-zinc-200 text-zinc-700 dark:bg-[#1B1C20] dark:text-zinc-300';

  if (!src || failed) {
    return (
      <span
        className={`flex ${sizeClass} shrink-0 items-center justify-center ${roundedClass} border border-black/5 text-xs font-bold dark:border-white/[0.08] ${fallbackTone}`}
        aria-hidden="true"
      >
        {name.slice(0, kind === 'map' ? 2 : 1).toUpperCase()}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={`${name} ${kind}`}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${sizeClass} shrink-0 ${roundedClass} border border-black/10 dark:border-white/[0.08] ${
        kind === 'agent'
          ? variant === 'portrait'
            ? 'bg-[#1A1C22] object-contain object-bottom p-0.5'
            : 'bg-[#1A1C22] object-cover object-center'
          : 'object-cover object-center'
      }`}
    />
  );
}
