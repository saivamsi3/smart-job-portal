import Link from "next/link";
import { Briefcase } from "lucide-react";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  href?: string;
  showText?: boolean;
  className?: string;
}

export default function Logo({
  size = "md",
  href = "/",
  showText = true,
  className = "",
}: LogoProps) {
  const iconSizes = {
    sm: "h-8 w-8 rounded-lg",
    md: "h-10 w-10 rounded-xl",
    lg: "h-12 w-12 rounded-2xl",
  };

  const briefcaseSizes = {
    sm: 16,
    md: 20,
    lg: 24,
  };

  const textSizes = {
    sm: "text-base",
    md: "text-xl",
    lg: "text-2xl",
  };

  const content = (
    <div className={`inline-flex items-center gap-2.5 group ${className}`}>
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 text-white shadow-md shadow-blue-500/25 group-hover:scale-105 group-hover:shadow-blue-500/40 transition-all duration-300 ${iconSizes[size]}`}
      >
        <Briefcase size={briefcaseSizes[size]} className="stroke-[2.2]" />
      </div>
      {showText && (
        <span
          className={`font-extrabold tracking-tight text-slate-900 dark:text-white ${textSizes[size]}`}
        >
          Smart
          <span className="bg-gradient-to-r from-blue-500 via-indigo-500 to-cyan-400 bg-clip-text text-transparent">
            Jobs
          </span>
        </span>
      )}
    </div>
  );

  if (href) {
    return <Link href={href}>{content}</Link>;
  }

  return content;
}
