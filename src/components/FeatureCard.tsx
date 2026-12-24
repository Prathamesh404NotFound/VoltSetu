import { type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  variant?: "default" | "glass" | "gradient";
}

export default function FeatureCard({ icon: Icon, title, description, variant = "default" }: FeatureCardProps) {
  return (
    <div
      className={cn(
        "group h-full p-6 rounded-[22px] border transition-all duration-300 hover:-translate-y-1",
        variant === "default" && "bg-white border-[#E2E6ED] shadow-[0_12px_32px_-18px_rgba(17,19,24,0.12)] hover:border-[#C5D8F5] hover:shadow-[0_20px_44px_-18px_rgba(17,19,24,0.16)]",
        variant === "glass" && "bg-white/[0.94] border-[#E2E6ED] shadow-[0_12px_32px_-18px_rgba(17,19,24,0.12)] hover:border-[#C5D8F5]",
        variant === "gradient" && "bg-[#F7F9FC] border-[#DDE4EE] hover:bg-white hover:border-[#B6D6FF] hover:shadow-[0_20px_44px_-18px_rgba(8,120,255,0.16)]"
      )}
    >
      <div className="w-11 h-11 rounded-xl bg-[#EEF0F4] group-hover:bg-[#0878FF] text-[#0878FF] group-hover:text-white flex items-center justify-center mb-4 transition-colors duration-300">
        <Icon className="w-5 h-5" />
      </div>
      <h3 className="font-display font-bold text-[18px] text-[#111318] tracking-tight mb-2">
        {title}
      </h3>
      <p className="text-[14px] text-[#555F70] leading-relaxed">
        {description}
      </p>
    </div>
  );
}
