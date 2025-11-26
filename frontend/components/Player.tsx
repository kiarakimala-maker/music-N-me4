'use client';
import React, { useRef } from 'react';
export default function Player({ src, trackId }: { src: string; trackId: number }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  return (
    <div className="player">
      <audio ref={audioRef} src={src} controls onPlay={async () => {
        try {
          await fetch(`${process.env.NEXT_PUBLIC_APP_URL || ''}/api/streams`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ trackId })
          });
        } catch (e) {}
      }} />
    </div>
  );
}
