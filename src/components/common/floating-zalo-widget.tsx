"use client";

import useDictionaries from "@/hooks/useDictionaries";

const ZALO_PHONE = "0975244131";
const ZALO_URL = `https://zalo.me/${ZALO_PHONE}`;

export function FloatingZaloWidget() {
  const { lang } = useDictionaries();
  const isVi = lang === "vi";

  return (
    <div className="fixed bottom-5 right-5 z-40">
      <a
        href={ZALO_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={isVi ? "Chat Zalo" : "Chat on Zalo"}
        className="group relative inline-flex h-14 items-center rounded-full bg-[#0068FF] text-white shadow-[0_10px_28px_rgba(0,104,255,0.38)] transition-all duration-300 ease-out hover:bg-[#0055D4] hover:shadow-[0_14px_34px_rgba(0,104,255,0.48)] focus:outline-none"
      >
        {/* Haravan-style soft sonar pulse ring anchored to right icon (stops on hover) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 h-14 w-14 rounded-full bg-[#0068FF]/35 animate-ping group-hover:animate-none group-hover:opacity-0"
          style={{ animationDuration: "2.2s" }}
        />

        {/* Expanding label — hidden by default, smoothly slides out to the left on hover */}
        <span className="relative z-10 max-w-0 overflow-hidden whitespace-nowrap pl-0 text-[14px] font-semibold tracking-tight opacity-0 transition-all duration-300 ease-out group-hover:max-w-[120px] group-hover:pl-5 group-hover:opacity-100">
          {isVi ? "Chat Zalo" : "Chat on Zalo"}
        </span>

        {/* Circular Zalo Icon pinned on the right */}
        <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full transition-transform duration-300 ease-out group-hover:scale-105">
          <svg
            viewBox="0 0 48 48"
            className="h-8 w-8"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M24 6C13.507 6 5 13.485 5 22.714c0 5.268 2.762 9.965 7.084 13.02-.298 2.275-1.157 4.44-2.295 5.955-.324.432-.018 1.045.522.978 2.912-.36 6.238-1.454 8.395-2.677A21.35 21.35 0 0 0 24 39.429c10.493 0 19-7.485 19-16.715C43 13.485 34.493 6 24 6Z"
              fill="currentColor"
            />
            <text
              x="24"
              y="26.5"
              textAnchor="middle"
              fill="#0068FF"
              fontSize="12"
              fontWeight="800"
              fontFamily="system-ui, -apple-system, sans-serif"
              letterSpacing="-0.3"
            >
              Zalo
            </text>
          </svg>
        </span>
      </a>
    </div>
  );
}
