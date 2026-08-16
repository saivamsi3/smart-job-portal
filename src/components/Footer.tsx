"use client";

import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-slate-900/90 py-4 text-slate-400 dark:border-white/10 dark:bg-[#050810] backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 text-xs sm:px-6">
        <Logo size="sm" href="/" showText={true} />
        <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
          © {new Date().getFullYear()} SmartJobs Inc. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
