import { useEffect, useRef } from "react";
import { VIDEO_PROGRESS_DEBOUNCE_MS, WATCHED_THRESHOLD } from "../lib/constants.js";

let apiLoadPromise = null;

function loadYouTubeApi() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (apiLoadPromise) return apiLoadPromise;

  apiLoadPromise = new Promise((resolve) => {
    const previousCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previousCallback?.();
      resolve(window.YT);
    };
    const script = document.createElement("script");
    script.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(script);
  });

  return apiLoadPromise;
}

export function useYouTubePlayer({
  youtubeId,
  initialSeconds,
  onProgress,
  onWatchedThreshold,
  onEnded,
}) {
  const containerRef = useRef(null);
  const callbacksRef = useRef({});

  useEffect(() => {
    callbacksRef.current = { onProgress, onWatchedThreshold, onEnded };
  });

  useEffect(() => {
    if (!youtubeId) return undefined;

    let cancelled = false;
    let intervalId = null;
    let player = null;
    let watchedThresholdReached = false;
    const container = containerRef.current;

    function marcarAssistido() {
      if (watchedThresholdReached) return;
      watchedThresholdReached = true;
      callbacksRef.current.onWatchedThreshold?.();
    }

    loadYouTubeApi().then((YT) => {
      if (cancelled || !container) return;

      // A API troca este elemento por um iframe, então ele fica fora do controle do React.
      const alvo = document.createElement("div");
      container.replaceChildren(alvo);

      player = new YT.Player(alvo, {
        videoId: youtubeId,
        width: "100%",
        height: "100%",
        playerVars: { rel: 0, modestbranding: 1 },
        events: {
          onReady: (event) => {
            if (initialSeconds > 5) event.target.seekTo(initialSeconds, true);
          },
          onStateChange: (event) => {
            if (cancelled || event.data !== YT.PlayerState.ENDED) return;
            marcarAssistido();
            callbacksRef.current.onEnded?.();
          },
        },
      });

      intervalId = window.setInterval(() => {
        if (typeof player?.getCurrentTime !== "function") return;
        const currentTime = player.getCurrentTime();
        const duration = player.getDuration();
        if (!duration) return;

        callbacksRef.current.onProgress?.(Math.floor(currentTime));
        if (currentTime / duration >= WATCHED_THRESHOLD) marcarAssistido();
      }, VIDEO_PROGRESS_DEBOUNCE_MS);
    });

    return () => {
      cancelled = true;
      if (intervalId) window.clearInterval(intervalId);
      player?.destroy?.();
      container?.replaceChildren();
    };
  }, [youtubeId]);

  return { containerRef };
}
