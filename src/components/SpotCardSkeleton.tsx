/**
 * SpotCardSkeleton — editorial shimmer placeholder matching redesigned SpotCard.
 */
export default function SpotCardSkeleton() {
  return (
    <div
      className="rounded-[22px] border border-[#E2E6ED] bg-white overflow-hidden shadow-[0_12px_30px_-18px_rgba(17,19,24,0.10)]"
      aria-hidden="true"
    >
      <div className="relative h-48 bg-[#EEF0F4] overflow-hidden">
        <div className="absolute inset-0 skeleton-shimmer" />
      </div>

      <div className="p-5 space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <div className="h-5 w-24 rounded-full bg-[#EEF0F4] overflow-hidden">
            <div className="h-full skeleton-shimmer" />
          </div>
          <div className="h-5 w-16 rounded-full bg-[#EEF0F4] overflow-hidden">
            <div className="h-full skeleton-shimmer" />
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="h-5 w-3/4 rounded-lg bg-[#EEF0F4] overflow-hidden">
            <div className="h-full skeleton-shimmer" />
          </div>
          <div className="h-4 w-1/2 rounded-lg bg-[#EEF0F4] overflow-hidden">
            <div className="h-full skeleton-shimmer" />
          </div>
        </div>

        <div className="h-16 w-full rounded-2xl bg-[#F4F6FA] overflow-hidden">
          <div className="h-full skeleton-shimmer" />
        </div>

        <div className="flex items-center gap-4 pt-1">
          <div className="h-4 w-16 rounded bg-[#EEF0F4] overflow-hidden">
            <div className="h-full skeleton-shimmer" />
          </div>
          <div className="h-4 w-14 rounded bg-[#EEF0F4] overflow-hidden">
            <div className="h-full skeleton-shimmer" />
          </div>
        </div>

        <div className="h-10 w-full rounded-full bg-[#EEF0F4] overflow-hidden mt-2">
          <div className="h-full skeleton-shimmer" />
        </div>
      </div>

      <style>{`
        .skeleton-shimmer {
          background: linear-gradient(
            90deg,
            transparent 0%,
            rgba(255, 255, 255, 0.72) 50%,
            transparent 100%
          );
          background-size: 200% 100%;
          animation: shimmer 1.4s ease-in-out infinite;
        }
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
      `}</style>
    </div>
  );
}
