import { type ReactNode } from "react";

type BrowserFrameProps = {
  domain: string;
  children: ReactNode;
  className?: string;
};

/** Janela de navegador: barra com endereço + área de conteúdo 16:10 */
export function BrowserFrame({ domain, children, className = "" }: BrowserFrameProps) {
  return (
    <div
      className={`overflow-hidden rounded-xl border border-(--border-strong) bg-(--frame-bg) shadow-(--frame-shadow) sm:rounded-2xl ${className}`}
    >
      <div className="flex h-8 items-center gap-3 bg-(--frame-bar) px-3 sm:h-9 sm:px-4">
        <div className="flex gap-1.5" aria-hidden>
          <span className="h-2 w-2 rounded-full bg-foreground/20 sm:h-2.5 sm:w-2.5" />
          <span className="h-2 w-2 rounded-full bg-foreground/20 sm:h-2.5 sm:w-2.5" />
          <span className="h-2 w-2 rounded-full bg-foreground/20 sm:h-2.5 sm:w-2.5" />
        </div>
        <div className="mx-auto flex min-w-0 max-w-[70%] items-center gap-1.5 rounded-md bg-(--frame-bg) px-3 py-1 font-mono text-[9px] text-(--muted) sm:text-[11px]">
          <svg
            className="h-2.5 w-2.5 shrink-0 opacity-70"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.5}
            aria-hidden
          >
            <rect x="5" y="11" width="14" height="10" rx="2" />
            <path d="M8 11V8a4 4 0 018 0v3" />
          </svg>
          <span className="truncate">{domain}</span>
        </div>
        <span className="w-9 sm:w-12" aria-hidden />
      </div>
      <div className="relative aspect-[16/10] overflow-hidden">{children}</div>
    </div>
  );
}

type PhoneFrameProps = {
  children: ReactNode;
  className?: string;
};

/** Moldura de celular com notch, proporção 390:844 */
export function PhoneFrame({ children, className = "" }: PhoneFrameProps) {
  return (
    <div
      className={`rounded-[1.6rem] border-[4px] border-[#101013] bg-[#101013] shadow-(--frame-shadow) ring-1 ring-white/15 sm:rounded-[2rem] sm:border-[5px] ${className}`}
    >
      <div className="relative aspect-[390/844] overflow-hidden rounded-[1.2rem] sm:rounded-[1.6rem]">
        <span
          className="absolute top-1.5 left-1/2 z-10 h-2 w-[30%] -translate-x-1/2 rounded-full bg-[#101013] sm:h-3"
          aria-hidden
        />
        {children}
      </div>
    </div>
  );
}
