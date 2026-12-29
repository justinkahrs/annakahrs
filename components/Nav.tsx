"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import buttons from "./Button.module.css";
import { dmSans, playfair } from "@/utils/fonts";



interface NavProps {
  setActive?: (href: string) => void;
  setPendingTarget?: (href: string | null) => void;
}

function Nav({ setActive, setPendingTarget }: NavProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();

    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const closeMenu = (target?: string) => {
    setOpen(false);
    if (target && pathname === "/") {
      setActive?.(target);
      setPendingTarget?.(target);
    }
  };

  const focusStyle = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current";
  const linkStyle = `${dmSans.className} rounded-sm text-4xl font-normal tracking-[-0.05em] transition-colors hover:text-(--highlight) sm:text-6xl ${focusStyle}`;
  const colors = "bg-(--background) text-zinc-900 border-zinc-900/10";

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-[100] h-[60px] border-b sm:border-b-0 ${colors}`}>
        <div className="mx-auto flex h-full w-full max-w-[1920px] items-center justify-between px-6">
          <Link
            href="/#home"
            onClick={() => closeMenu("#home")}
            aria-label="Go to home"
            className={`${playfair.className} flex w-9 aspect-square shrink-0 items-center justify-center rounded-full bg-zinc-900 text-sm font-semibold text-white ${focusStyle}`}
          >
            AK
          </Link>
          <button
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={open}
            aria-controls="site-navigation"
            aria-haspopup="dialog"
            className={buttons.icon}
            onClick={() => setOpen(true)}
          >
            <svg aria-hidden="true" className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 5.25h16.5M3.75 12h16.5m-16.5 6.75h16.5" />
            </svg>
          </button>
        </div>
      </header>

      <dialog
        ref={dialogRef}
        id="site-navigation"
        aria-label="Site navigation"
        onCancel={() => setOpen(false)}
        onClose={() => setOpen(false)}
        className={`${dmSans.className} fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none border-0 p-0 backdrop:bg-transparent ${colors}`}
      >
        <div className="mx-auto flex h-[60px] w-full max-w-[1920px] items-center justify-between px-6">
          <Link
            href="/#home"
            onClick={() => closeMenu("#home")}
            aria-label="Go to home"
            className={`${playfair.className} flex w-9 aspect-square items-center justify-center rounded-full bg-zinc-900 text-sm font-semibold text-white ${focusStyle}`}
          >
            AK
          </Link>
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => closeMenu()}
            className={buttons.icon}
          >
            <svg aria-hidden="true" className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <nav aria-label="Main navigation" className="flex min-h-[calc(100dvh-60px)] flex-col items-center justify-center gap-7 px-6 py-12 sm:gap-9">
          <Link href="/#home" onClick={() => closeMenu("#home")} className={linkStyle}>Home</Link>
          <Link href="/#projects" onClick={() => closeMenu("#projects")} className={linkStyle}>Projects</Link>
          <Link href="/blog" onClick={() => closeMenu()} className={linkStyle}>Blog</Link>
          <a href="https://www.linkedin.com/in/annakahrs/" target="_blank" rel="noopener noreferrer" onClick={() => closeMenu()} className={linkStyle}>LinkedIn</a>
          <Link
            href="/contact"
            onClick={() => closeMenu()}
            className={`${buttons.button} ${buttons.primary} mt-3`}
          >
            Contact
          </Link>
        </nav>
      </dialog>
    </>
  );
}

export default Nav;
