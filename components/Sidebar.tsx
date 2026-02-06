"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Database, MonitorPlay, Settings2 } from "lucide-react";
import { clsx } from "clsx";
import { useEffect, useState } from "react";

export function Sidebar() {
  const pathname = usePathname();
  const [displayText, setDisplayText] = useState("");
  const [signatureText, setSignatureText] = useState("");
  const fullText = "NANO_REVERSE";
  const fullSignature = "DESIGNED_BY_HE_YAN_ZU";

  useEffect(() => {
    // Typing animation for Title
    let index = 0;
    let isDeleting = false;
    let timeoutId: NodeJS.Timeout;

    const typeTitle = () => {
      setDisplayText(fullText.substring(0, index));

      if (!isDeleting && index < fullText.length) {
        index++;
        timeoutId = setTimeout(typeTitle, 150);
      } else if (!isDeleting && index === fullText.length) {
        isDeleting = true;
        timeoutId = setTimeout(typeTitle, 5000); // Longer pause
      } else if (isDeleting && index > 0) {
        index--;
        timeoutId = setTimeout(typeTitle, 100);
      } else {
        isDeleting = false;
        timeoutId = setTimeout(typeTitle, 500);
      }
    };

    typeTitle();
    return () => clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    // Typing animation for Signature
    let index = 0;
    let isDeleting = false;
    let timeoutId: NodeJS.Timeout;

    const typeSignature = () => {
      setSignatureText(fullSignature.substring(0, index));

      if (!isDeleting && index < fullSignature.length) {
        index++;
        timeoutId = setTimeout(typeSignature, 100);
      } else if (!isDeleting && index === fullSignature.length) {
        isDeleting = true;
        timeoutId = setTimeout(typeSignature, 3000);
      } else if (isDeleting && index > 0) {
        index--;
        timeoutId = setTimeout(typeSignature, 50);
      } else {
        isDeleting = false;
        timeoutId = setTimeout(typeSignature, 1000);
      }
    };

    // Slight delay start for signature
    const startDelay = setTimeout(typeSignature, 1000);
    return () => {
      clearTimeout(timeoutId);
      clearTimeout(startDelay);
    };
  }, []);

  const navItems = [
    { name: "Workbench", href: "/", icon: MonitorPlay },
    { name: "Archive", href: "/archive", icon: Database },
    { name: "Settings", href: "/settings", icon: Settings2 },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-16 md:w-20 lg:w-24 border-r border-zinc-200 h-screen fixed left-0 top-0 flex-col items-center py-8 bg-white/80 backdrop-blur-md z-50 shadow-sm overflow-hidden">
        <div className="absolute top-24 left-1/2 -translate-x-1/2 w-full flex justify-center">
          <div className="text-xs font-bold tracking-widest text-rose-600 rotate-90 whitespace-nowrap origin-center">
            {displayText}
            <span className="animate-pulse">_</span>
          </div>
        </div>
        
        <div className="flex-1 flex flex-col justify-center items-center gap-8 w-full px-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={clsx(
                  "p-4 rounded-full transition-all duration-300 group relative flex items-center justify-center w-12 h-12 md:w-14 md:h-14",
                  isActive 
                    ? "text-white bg-accent shadow-[inset_0_2px_4px_rgba(255,255,255,0.3),0_4px_12px_rgba(225,29,72,0.3)]" 
                    : "text-zinc-400 hover:text-zinc-600 hover:bg-zinc-100"
                )}
              >
                <item.icon size={24} strokeWidth={1.5} />
                <span className="sr-only">{item.name}</span>
              </Link>
            );
          })}
        </div>

        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 w-full flex justify-center">
          <span className="text-[10px] text-zinc-300 font-mono tracking-tighter opacity-50 hover:opacity-100 transition-opacity cursor-default rotate-90 whitespace-nowrap origin-center">
            {signatureText}
          </span>
        </div>
      </aside>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full h-16 bg-white/80 backdrop-blur-xl border-t border-zinc-200 z-50 flex items-center justify-around px-8 shadow-[0_-4px_20px_-5px_rgba(0,0,0,0.05)]">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={clsx(
                "p-3 rounded-full transition-all duration-300 group relative flex items-center justify-center",
                isActive 
                  ? "text-rose-600 bg-rose-50" 
                  : "text-zinc-400 hover:text-zinc-600"
              )}
            >
              <item.icon size={24} strokeWidth={2} />
              <span className="sr-only">{item.name}</span>
              {isActive && (
                <span className="absolute -bottom-1 w-1 h-1 bg-rose-600 rounded-full" />
              )}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
