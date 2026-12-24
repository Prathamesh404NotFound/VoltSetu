/**
 * SpotCardSkeleton — editorial shimmer placeholder matching redesigned SpotCard.
 */
export default function SpotCardSkeleton() {
  return (
    <div
      className="rounded-[24px] border border-[#E2E6ED] bg-white overflow-hidden shadow-[0_14px_38px_-20px_rgba(17,19,24,0.12)]"
      aria-hidden="true"
    >
      <div className="relative h-48 rounded-b-[18px] bg-[#EEF0F4] overflow-hidden">
        <div className="absolute inset-0 skeleton-shimmer" />
      </div>

      <div className="p-4 sm:p-5 space-y-3">
        <div className="h-5 w-3/4 rounded-lg bg-[#EEF0F4] overflow-hidden">
          <div className="h-full skeleton-shimmer" />
        </div>

        <div className="h-20 w-full rounded-[16px] bg-[#F4F6FA] border border-[#E6EAF1] overflow-hidden">
          <div className="h-full skeleton-shimmer" />
        </div>

        <div className="h-14 w-full rounded-[14px] bg-[#F4F6FA]/70 border border-[#E6EAF1] overflow-hidden">
          <div className="h-full skeleton-shimmer" />
        </div>

        <div className="h-11 w-full rounded-full bg-[#EEF0F4] overflow-hidden">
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
