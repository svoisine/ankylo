/**
 * 
 * player headshot with silhouette fallback
 * 
 * headshot URLs come from backend; might be:
 *      - a real NFL CDN URL
 *      - an empty string ""
 *      - null
 *      - broken/404 (removed images)
*/

import { useState } from 'react';

interface PlayerAvatarProps {
    headshotUrl: string | null;
    playerName: string;
    size?: 'sm' | 'md' | 'lg' | 'full';
}

const SIZE_CLASSES = {
    sm: 'w-10 h-10',
    md: 'w-16 h-16',
    lg: 'w-24 h-24',
    full: 'w-full h-full',
};

export default function PlayerAvatar({
    headshotUrl,
    playerName,
    size = 'full',
}: PlayerAvatarProps) {
    const [imageFailed, setImageFailed] = useState(false);
    const showImage = headshotUrl && headshotUrl.trim() !== '' && !imageFailed;

    return (
        <div
            className={`${SIZE_CLASSES[size]} relative flex items=end justify-center overflow-hidden`}
        >
            {showImage ? (
                <img 
                    src = {headshotUrl}
                    alt = {`${playerName} headshot`}
                    className = 'w-full h-full object-contain'
                    onError = {() => setImageFailed(true)}
                    loading = 'lazy'
                />
            ) : (
                // silhouette fallback
                <div
                    aria-label={`${playerName} silhouette (no photo available)`}
                    role = 'img'
                    className = "w-full h-full flex items-end justify-center"
                >
                    <div className = "relative w-3/5 h-4/5">
                        {/* head */}
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/5 aspect-square rounded-full bg-coral"/>
                        {/* shoulders */}
                        <div className="absolute bottom-0 left-0 right-0 h-3/5 rounded-t-[50%] bg-coral"/>
                    </div>
                </div>
            )}
        </div>
    );
}

