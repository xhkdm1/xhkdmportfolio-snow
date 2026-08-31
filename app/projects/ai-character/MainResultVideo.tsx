"use client";

import { useRef, useState } from "react";

type MainResultVideoProps = {
  src: string;
  poster?: string;
};

export default function MainResultVideo({
  src,
  poster,
}: MainResultVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasError, setHasError] = useState(false);

  const retry = () => {
    setHasError(false);
    videoRef.current?.load();
  };

  return (
    <div className="relative aspect-[9/16] w-full bg-black">
      <video
        ref={videoRef}
        width={720}
        height={1280}
        controls
        playsInline
        preload="metadata"
        poster={poster}
        aria-label="김주현과 이준우의 AI 캐릭터 대화 장면"
        onError={() => setHasError(true)}
        onLoadedMetadata={() => setHasError(false)}
        className="h-full w-full object-contain"
      >
        <source src={src} type="video/mp4" />
        브라우저에서 영상을 재생할 수 없습니다.
      </video>

      {hasError && (
        <div
          role="alert"
          className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-950/95 px-6 text-center text-white"
        >
          <p className="text-sm leading-6 text-zinc-300">
            영상을 불러오지 못했습니다. 네트워크 연결을 확인한 뒤 다시
            시도해주세요.
          </p>
          <button
            type="button"
            onClick={retry}
            className="mt-4 rounded-full border border-zinc-600 px-4 py-2 text-sm font-medium transition hover:border-zinc-400 hover:bg-zinc-900"
          >
            다시 불러오기
          </button>
        </div>
      )}
    </div>
  );
}
