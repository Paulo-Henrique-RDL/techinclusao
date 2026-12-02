import { useYouTubePlayer } from "../hooks/useYouTubePlayer.js";

export function VideoPlayer(props) {
  const { containerRef } = useYouTubePlayer(props);
  return (
    <div
      ref={containerRef}
      className="aspect-video w-full overflow-hidden rounded-lg bg-ink [&>iframe]:h-full [&>iframe]:w-full"
    />
  );
}
