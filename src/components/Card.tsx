import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

type CardProps = {
  title: string;
  tech: string;
  videoSrc: string;
  posterSrc: string;
};

export function Card({ title, tech, videoSrc, posterSrc }: CardProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const navigate = useNavigate();

  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

  const handleMouseEnter = () => {
    setIsHovering(true);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  const handleClick = () => {
    if (isMobile && !showVideo) {
      setHasInteracted(true);
      setShowVideo(true);

      requestAnimationFrame(() => {
        videoRef.current?.play().catch(() => {});
      });
    } else {
      navigate("/animation/" + title.toLowerCase().replace(/\s+/g, "-"));
    }
  };

  return (
    <div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      // onClick={() =>
      //   navigate("/animation/" + title.toLowerCase().replace(/\s+/g, "-"))
      // }
      onClick={handleClick}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0e100f] transition hover:border-[#0ae448]/40"
    >
      {/* Preview Area */}
      <div className="relative aspect-video overflow-hidden">
        {/* For desktop view */}
        {!isMobile && (
          <img
            src={posterSrc}
            alt={title}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
              isHovering ? "opacity-0" : "opacity-100"
            }`}
          />
        )}

        {!isMobile && (
          <video
            ref={videoRef}
            src={videoSrc}
            muted
            loop
            playsInline
            preload="metadata"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
              isHovering ? "opacity-100" : "opacity-0"
            }`}
          />
        )}

        {/* For mobile view */}
        {isMobile && (
          <img
            src={posterSrc}
            alt={title}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
              showVideo ? "opacity-0" : "opacity-100"
            }`}
          />
        )}
        {isMobile && (
          <video
            ref={videoRef}
            src={videoSrc}
            muted
            loop
            playsInline
            preload="metadata"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
              showVideo ? "opacity-100" : "opacity-0"
            }`}
          />
        )}
      </div>

      {/* Card Footer */}
      <div className="p-4">
        <h3 className="text-base font-medium text-white">{title}</h3>
        <p className="mt-1 text-sm text-white/60">{tech}</p>
      </div>

      {/* Tap Hint (Mobile Only, Before Interaction) */}
      {isMobile && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="rounded-full bg-[#0e100f]/60 px-4 py-2 backdrop-blur-md">
            <span className="flex items-center gap-2 text-sm font-medium text-[#abff84]">
              {hasInteracted ? (
                <span>Tap again to open</span>
              ) : (
                <span>Tap to preview</span>
              )}
            </span>
          </div>
        </div>
      )}

      {/* Hover Accent */}
      {/* <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-transparent transition group-hover:ring-[#0ae448]/30" /> */}
    </div>
  );
}
