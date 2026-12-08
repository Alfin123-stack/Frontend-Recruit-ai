"use client";

import { m as motion } from "framer-motion";
import { X } from "lucide-react";

export function InterviewModalShell({
  title,
  subtitle,
  onClose,
  maxWidth = "max-w-[600px]",
  zIndex = "z-[100]",
  icon,
  children,
}: {
  title: string;
  subtitle?: string;
  onClose: () => void;
  maxWidth?: string;
  zIndex?: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div
      data-sheet className={`fixed inset-0 ${zIndex} flex items-center justify-center p-4 bg-ink/40 backdrop-blur-[4px]`}>
      <div className="absolute inset-0" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 8 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className={`relative w-full ${maxWidth} max-h-[92dvh] flex flex-col bg-canvas border border-rule rounded-[24px] overflow-hidden shadow-[0px_20px_40px_0px_rgba(0,0,0,0.1)]`}>
        <div className="h-px w-full bg-gradient-to-r from-transparent via-violet/40 to-transparent flex-shrink-0" />
        <div className="flex items-center justify-between px-6 py-5 border-b border-rule flex-shrink-0">
          <div className="flex items-center gap-3">
            {icon && (
              <div className="w-9 h-9 rounded-[10px] bg-violet/10 border border-rule flex items-center justify-center text-violet">
                {icon}
              </div>
            )}
            <div>
              <h2 className="font-medium tracking-[-0.02em] text-[0.95rem] text-ink leading-none">
                {title}
              </h2>
              {subtitle && (
                <p className="text-[0.72rem] text-nav mt-[3px]">
                  {subtitle}
                </p>
              )}
            </div>
          </div>
          <button
            title="close"
            onClick={onClose}
            className="w-8 h-8 rounded-[8px] bg-ink/[0.03] border border-ink/[0.07] flex items-center justify-center text-nav hover:text-ink hover:border-violet/25 transition-all cursor-pointer">
            <X size={14} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-4">
          {children}
        </div>
      </motion.div>
    </div>
  );
}
